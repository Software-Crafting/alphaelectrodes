// End-to-end check of the demo in headless Chrome, through the DevTools Protocol (no packages to install).
// Serve the site first:  cd design-system/web && python3 -m http.server 8765 --bind 127.0.0.1
// Then run:              node design-system/tests/e2e.mjs
import { spawn } from 'node:child_process';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const BASE = process.env.BASE_URL ?? 'http://127.0.0.1:8765/';
const PORT = 9333;
const chrome = spawn('google-chrome', ['--headless=new', '--disable-gpu', `--remote-debugging-port=${PORT}`,
  `--user-data-dir=${mkdtempSync(join(tmpdir(), 'alpha-e2e-'))}`, '--window-size=1280,900', 'about:blank'], { stdio: 'ignore' });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const pending = new Map();
const errors = [];
let ws;
let id = 0;

async function pageSocket() {
  for (let i = 0; i < 40; i += 1) {
    try {
      const page = (await (await fetch(`http://127.0.0.1:${PORT}/json`)).json()).find((t) => t.type === 'page');
      if (page) return page.webSocketDebuggerUrl;
    } catch { /* chrome still starting */ }
    await sleep(250);
  }
  throw new Error('Chrome did not start');
}
const send = (method, params = {}) => new Promise((resolve, reject) => {
  id += 1;
  pending.set(id, { resolve, reject });
  ws.send(JSON.stringify({ id, method, params }));
});
async function evaluate(expression) {
  const r = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
  if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? r.exceptionDetails.text);
  return r.result.value;
}
async function go(path) {
  await send('Page.navigate', { url: BASE + path });
  await sleep(1200);
}
function check(name, ok, detail = '') {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? `  (${detail})` : ''}`);
  if (!ok) process.exitCode = 1;
}
const fill = (values) => `(() => { ${Object.entries(values).map(([k, v]) => `document.getElementById('${k}').value = ${JSON.stringify(v)};`).join(' ')} })()`;
const submit = "document.querySelector('form [type=submit]').click()";

try {
  ws = new WebSocket(await pageSocket());
  await new Promise((r) => ws.addEventListener('open', r));
  ws.addEventListener('message', (event) => {
    const m = JSON.parse(event.data);
    if (m.id && pending.has(m.id)) {
      const p = pending.get(m.id);
      pending.delete(m.id);
      if (m.error) p.reject(new Error(m.error.message)); else p.resolve(m.result);
    }
    if (m.method === 'Runtime.exceptionThrown') errors.push(m.params.exceptionDetails.exception?.description);
    if (m.method === 'Log.entryAdded' && m.params.entry.level === 'error') errors.push(`${m.params.entry.text} ${m.params.entry.url ?? ''}`);
  });
  await send('Page.enable');
  await send('Runtime.enable');
  await send('Log.enable');

  /* every page renders */
  for (const p of ['index.html', 'products.html', 'product.html?id=alpha-tungsten-color', 'industries.html', 'quality.html',
    'about.html', 'contact.html', 'dealer.html', 'bulk.html', 'catalogue.html', 'enquiries.html', 'icons.html',
    'catalogue-print.html', 'product.html?id=not-a-product']) {
    await go(p);
    check(`renders ${p}`, await evaluate("!!document.querySelector('.site-header, .doc-bar') && document.querySelector('main').innerText.length > 50"));
  }

  /* home */
  await go('index.html');
  check('home lists 15 ranges', await evaluate("document.querySelectorAll('[data-ranges] .range-card').length === 15"));
  check('home lists 8 popular grades', await evaluate("document.querySelectorAll('[data-popular] .product-card').length === 8"));
  await evaluate('scrollTo(0, document.documentElement.scrollHeight)');
  await sleep(1500);
  check('fast scroll to bottom reveals every section', await evaluate("document.querySelectorAll('.reveal:not(.in)').length === 0"));
  const broken = await evaluate("[...document.images].filter(i => i.complete && i.naturalWidth === 0 && i.loading !== 'lazy').map(i => i.src)");
  check('home images load', broken.length === 0, broken.join(', '));

  /* hero carousel */
  await evaluate('scrollTo(0, 0)');
  check('carousel has 4 slides and only previous and next buttons', await evaluate("document.querySelectorAll('.slide').length === 4 && document.querySelectorAll('.carousel-panel button').length === 2"));
  check('one heading level 1 on home', await evaluate("document.querySelectorAll('h1').length === 1"));
  await evaluate("document.querySelector('[data-next]').click()");
  check('next shows slide 2', await evaluate("document.querySelectorAll('.slide')[1].classList.contains('is-active') && document.querySelectorAll('.slide')[0].inert"));
  await evaluate("document.querySelector('[data-prev]').click(); document.querySelector('[data-prev]').click()");
  check('previous wraps to slide 4', await evaluate("document.querySelectorAll('.slide')[3].classList.contains('is-active')"));

  /* product list */
  await go('products.html?range=hard-facing');
  check('range filter from address', await evaluate("document.querySelectorAll('[data-products] .product-card').length === 7"));
  await evaluate("{ const s = document.querySelector('[data-search]'); s.value = 'crusher'; s.dispatchEvent(new Event('input')); }");
  check('search shows a loader while typing', await evaluate("!!document.querySelector('.search .spinner')"));
  await sleep(700);
  check('search narrows the list', await evaluate("document.querySelectorAll('[data-products] .product-card').length") < 7);
  check('loader turns into a clear button', await evaluate("!document.querySelector('.search .spinner') && !!document.querySelector('.search-clear')"));
  await evaluate("{ const s = document.querySelector('[data-search]'); s.value = 'zzzz'; s.dispatchEvent(new Event('input')); }");
  await sleep(700);
  check('no results shows the empty state', await evaluate("!!document.querySelector('.empty [data-clear-search]') && !!document.querySelector('.empty [data-range=all]')"));
  await evaluate("document.querySelector('.empty [data-clear-search]').click()");
  check('clear search brings the range back', await evaluate("document.querySelectorAll('[data-products] .product-card').length === 7 && document.querySelector('[data-search]').value === ''"));

  /* product enquiry */
  await go('enquiry.html?product=hard-facing-electrodes-alpha-hard-600');
  check('product filled from address', await evaluate("document.querySelector('[data-role=product]').value === 'hard-facing-electrodes-alpha-hard-600'"));
  check('sizes follow the product', await evaluate("[...document.querySelector('[data-role=size]').options].some(o => o.text === '4.0 mm')"));
  await evaluate(submit);
  check('empty form shows errors', await evaluate("document.querySelectorAll('.error').length >= 3 && location.pathname.endsWith('enquiry.html')"));
  await evaluate(`
    document.querySelector('.add-item').click();
    const rows = document.querySelectorAll('.item-row');
    rows[0].querySelector('[data-role=qty]').value = '200';
    const second = rows[1].querySelector('[data-role=product]');
    second.value = 'stainless-steel-filler-wire-for-tig-welding-alpha-tig-316l';
    second.dispatchEvent(new Event('change', { bubbles: true }));
    rows[1].querySelector('[data-role=size]').value = '2.4 mm';
    rows[1].querySelector('[data-role=qty]').value = '50';`);
  await evaluate(fill({ name: 'Test Buyer', phone: '12345', city: 'Noida', email: 'buyer@example.com' }));
  await evaluate(submit);
  check('short phone number rejected', await evaluate("document.getElementById('phone').getAttribute('aria-invalid') === 'true'"));
  await evaluate(fill({ phone: '98100 12345' }));
  await evaluate(submit);
  await sleep(1500);
  const ref = await evaluate("new URLSearchParams(location.search).get('ref')");
  check('goes to thanks page with a reference', /^AA-\d{4}-\d{4}$/.test(ref ?? ''), ref);
  check('thanks page lists both products', await evaluate("['Alpha TIG 316L', 'Alpha Hard 600'].every(n => document.querySelector('.table').innerText.includes(n))"));
  check('thanks page shows both emails', await evaluate("document.querySelectorAll('.email-preview').length === 2"));

  /* tracker */
  await go('enquiries.html');
  check('tracker lists the new enquiry', await evaluate(`document.querySelector('[data-rows]').innerText.includes('${ref}')`));
  await evaluate(`const s = document.querySelector('select[data-ref="${ref}"]'); s.value = 'Quoted'; s.dispatchEvent(new Event('change', { bubbles: true }))`);
  await go('enquiries.html');
  check('status change is kept', await evaluate(`document.querySelector('select[data-ref="${ref}"]').value === 'Quoted'`));

  /* dealer */
  await go('dealer.html');
  await evaluate(fill({ company: 'Shop', kind: 'Welding store', city: 'Agra', state: 'Uttar Pradesh', volume: 'Under 500 kg', name: 'Owner', phone: '9810012345' }));
  await evaluate(submit);
  check('dealer form needs a range', await evaluate("!!document.querySelector('[data-require-one] .error')"));
  await evaluate("document.querySelector('input[name=ranges]').click()");
  await evaluate(submit);
  await sleep(1500);
  check('dealer form sends', await evaluate("location.pathname.endsWith('thanks.html') && document.body.innerText.includes('Application received')"));

  /* catalogue and data sheet */
  await go('catalogue.html?product=low-hydrogen-electrodes-for-mild-alpha-7018');
  await evaluate(fill({ name: 'Reader', company: 'Co', email: 'r@example.com', phone: '9810012345' }));
  await evaluate(submit);
  await sleep(1500);
  check('data sheet arrives as an email attachment', await evaluate("!!document.querySelector('.attachment[href=\"catalogue-print.html?product=low-hydrogen-electrodes-for-mild-alpha-7018\"]')"));

  /* demo switch: skip checks sends an empty form, and the choice carries to other pages */
  await go('contact.html');
  await evaluate("document.querySelector('[data-skip]').click()");
  await evaluate(submit);
  await sleep(1500);
  check('skip checks sends an empty form', await evaluate("location.pathname.endsWith('thanks.html') && document.body.innerText.includes('Thank you, there')"));
  await go('dealer.html');
  check('skip checks is remembered on other forms', await evaluate("document.querySelector('[data-skip]').checked"));
  await evaluate("document.querySelector('[data-skip]').click()");

  await go('bulk.html');
  check('monthly form asks quantity per month', await evaluate("document.querySelector('label[for$=-qty]').textContent === 'Per month'"));

  /* phone width */
  await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 800, deviceScaleFactor: 1, mobile: true });
  await go('index.html');
  await evaluate("document.querySelector('.menu-btn').click()");
  check('mobile menu opens', await evaluate("document.getElementById('mobile-nav').classList.contains('open')"));
  for (const p of ['index.html', 'products.html', 'enquiry.html', 'enquiries.html', 'quality.html', 'dealer.html', 'about.html', 'industries.html', 'contact.html']) {
    await go(p);
    const width = await evaluate('document.documentElement.scrollWidth');
    check(`no sideways scroll at 390 px: ${p}`, width <= 390, `${width}px`);
  }

  check('no console errors', errors.length === 0, errors.join(' | '));
} finally {
  ws?.close();
  chrome.kill();
}
