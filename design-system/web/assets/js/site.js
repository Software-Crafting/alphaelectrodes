/* Shared page parts: header, footer, mobile menu, toast and the reveal on scroll.
   Each page has <div data-part="header"></div> and <div data-part="footer"></div>; this file fills them,
   so the menu and contact details live in one place. */
(() => {
  const COMPANY = {
    phones: [
      { label: '011-4104 1441', href: 'tel:+911141041441' },
      { label: '011-4104 1341', href: 'tel:+911141041341' },
      { label: '+91 83680 63014', href: 'tel:+918368063014' },
    ],
    email: 'sales@alphaelectrodes.com',
    office: 'B-21 & 22, DSIIDC Complex, Kirti Nagar Industrial Area, New Delhi 110015',
    works: 'Plot B-5, Sector A-5/6, UPSIDC Tronica City, Loni, Ghaziabad, UP 201102',
    hours: 'Monday to Saturday, 10 am to 6 pm',
    /* from the company profile on the current site */
    supplies: ['Delhi', 'Noida', 'Faridabad', 'Panipat', 'Haryana', 'Ambala', 'Karnal', 'Punjab', 'Ludhiana', 'Amritsar',
      'Jalandhar', 'Himachal Pradesh', 'Dehradun', 'Haridwar', 'Rudrapur', 'Jaipur', 'Jodhpur', 'Agra', 'Kanpur', 'Lucknow'],
    exports: ['Nepal', 'Bangladesh', 'Nigeria'],
  };

  const NAV = [
    ['products.html', 'Products', 'products'],
    ['industries.html', 'Industries', 'industries'],
    ['quality.html', 'Quality', 'quality'],
    ['about.html', 'About', 'about'],
    ['dealer.html', 'Dealers', 'dealer'],
    ['contact.html', 'Contact', 'contact'],
  ];

  /* icon('phone') is a glyph; icon('power', 'ai lg') is a picture */
  const icon = (name, cls = 'ic') => {
    const glyph = cls.split(' ')[0] === 'ic';
    return `<svg class="${cls}" aria-hidden="true"><use href="#ai-${glyph ? 'ui-' : ''}${name}"/></svg>`;
  };
  const escape = (value) => String(value ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const logo = '<a class="logo" href="index.html" aria-label="Alpha Arc Pvt. Ltd., home"><span class="logo-name">Alpha Arc Pvt. Ltd.</span><span class="logo-sub">ISO 9001:2015 CERTIFIED CO</span></a>';

  function header(current) {
    const links = NAV.map(([href, label, id]) => `<a href="${href}"${id === current ? ' aria-current="page"' : ''}>${label}</a>`).join('');
    return `
      <header class="site-header">
        <div class="wrap header-bar">
          ${logo.replace('class="logo"', 'class="logo header-box"')}
          <nav class="nav header-box" aria-label="Main">${links}</nav>
          <div class="header-actions header-box">
            <a class="header-phone" href="${COMPANY.phones[0].href}">${icon('phone')}${COMPANY.phones[0].label}</a>
            <a class="btn sm" href="enquiry.html">Send enquiry</a>
            <button class="menu-btn" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="mobile-nav">${icon('menu')}</button>
          </div>
        </div>
        <nav class="mobile-nav" id="mobile-nav" aria-label="Main">
          ${links}
          <a href="${COMPANY.phones[0].href}">Call ${COMPANY.phones[0].label}</a>
          <a class="btn block" href="enquiry.html">Send enquiry</a>
        </nav>
      </header>`;
  }

  function footer() {
    const ranges = window.CATALOGUE?.categories.slice(0, 6)
      .map((c) => `<li><a href="products.html?range=${c.id}">${c.name}</a></li>`).join('') ?? '';
    return `
      <footer class="site-footer">
        <div class="wrap">
          <div class="footer-grid">
            <div>
              ${logo}
              <p>Manufacturer of welding electrodes and filler wires, supplying fabricators, dealers and plants across India since 2008.</p>
            </div>
            <div>
              <h2>Products</h2>
              <ul>${ranges}<li><a href="products.html">All products</a></li></ul>
            </div>
            <div>
              <h2>Company</h2>
              <ul>
                <li><a href="about.html">About us</a></li>
                <li><a href="industries.html">Industries</a></li>
                <li><a href="quality.html">Quality and approvals</a></li>
                <li><a href="dealer.html">Become a dealer</a></li>
                <li><a href="bulk.html">Monthly requirement</a></li>
                <li><a href="catalogue.html">Request catalogue</a></li>
              </ul>
            </div>
            <div>
              <h2>Contact</h2>
              <ul class="footer-contact">
                <li>${icon('pin')}<span>${COMPANY.office}</span></li>
                <li>${icon('phone')}<span>${COMPANY.phones.map((p) => `<a href="${p.href}">${p.label}</a>`).join('<br>')}</span></li>
                <li>${icon('mail')}<a href="mailto:${COMPANY.email}">${COMPANY.email}</a></li>
                <li>${icon('clock')}<span>${COMPANY.hours}</span></li>
              </ul>
            </div>
          </div>
          <div class="footer-bottom">
            <span>© 2026 Alpha Arc Pvt. Ltd. All rights reserved.</span>
            <span><a href="enquiries.html">Enquiry tracker (team)</a> · <a href="icons.html">Icons</a> · Demo by Software Crafting</span>
          </div>
        </div>
      </footer>`;
  }

  function mountParts() {
    const current = document.body.dataset.page;
    document.querySelectorAll('[data-part="header"]').forEach((el) => { el.outerHTML = header(current); });
    document.querySelectorAll('[data-part="footer"]').forEach((el) => { el.outerHTML = footer(); });
    const place = (name) => `<li>${icon('pin', 'ic sm')}${name}</li>`;
    document.querySelectorAll('[data-places]').forEach((el) => {
      el.innerHTML = `<ul class="places">${COMPANY.supplies.map(place).join('')}</ul>
        <h3 class="places-title">Exports</h3>
        <ul class="places exports">${COMPANY.exports.map(place).join('')}</ul>`;
    });
    const siteHeader = document.querySelector('.site-header');
    const hero = document.querySelector('.hero');
    const onScroll = () => {
      const overHero = Boolean(hero) && hero.getBoundingClientRect().bottom > 80;
      siteHeader.classList.toggle('on-hero', overHero);
      siteHeader.classList.toggle('scrolled', !overHero && scrollY > 8);
    };
    addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    const button = document.querySelector('.menu-btn');
    const panel = document.getElementById('mobile-nav');
    button?.addEventListener('click', () => {
      const open = panel.classList.toggle('open');
      button.setAttribute('aria-expanded', String(open));
      button.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      button.innerHTML = icon(open ? 'close' : 'menu');
      document.body.style.overflow = open ? 'hidden' : '';
    });
  }

  /* fade sections in as they come into view; anything above the fold line counts, so a fast scroll never skips one */
  function reveal() {
    const check = () => {
      const pending = document.querySelectorAll('.reveal:not(.in)');
      pending.forEach((el) => { if (el.getBoundingClientRect().top < innerHeight * 0.92) el.classList.add('in'); });
      if (pending.length === 0) removeEventListener('scroll', onScroll);
    };
    let queued = false;
    const onScroll = () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => { queued = false; check(); });
    };
    addEventListener('scroll', onScroll, { passive: true });
    check();
  }

  let toastTimer;
  function toast(message) {
    let el = document.querySelector('.toast');
    if (!el) {
      el = document.createElement('div');
      el.className = 'toast';
      el.setAttribute('role', 'status');
      document.body.append(el);
    }
    el.textContent = message;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
  }

  const params = new URLSearchParams(location.search);
  const findProduct = (slug) => window.CATALOGUE?.products.find((p) => p.slug === slug);
  const findCategory = (id) => window.CATALOGUE?.categories.find((c) => c.id === id);

  /* Search box: a small loader shows while results update, then a clear button replaces it.
     onSearch runs once typing pauses, not on every key. */
  function searchBox(input, onSearch, wait = 350) {
    const status = document.createElement('span');
    status.className = 'search-status';
    input.after(status);
    let timer;
    const idle = () => {
      status.innerHTML = input.value ? `<button type="button" class="search-clear" aria-label="Clear search">${icon('close')}</button>` : '';
    };
    input.addEventListener('input', () => {
      clearTimeout(timer);
      status.innerHTML = '<span class="spinner" role="status" aria-label="Searching"></span>';
      timer = setTimeout(() => { onSearch(input.value); idle(); }, wait);
    });
    status.addEventListener('click', (event) => {
      if (!event.target.closest('.search-clear')) return;
      input.value = '';
      onSearch('');
      idle();
      input.focus();
    });
    return { clear: () => { input.value = ''; onSearch(''); idle(); } };
  }

  const productCard = (p) => `
    <a class="card product-card" href="product.html?id=${p.slug}">
      <div class="thumb"><img src="${p.image}" alt="${escape(p.name)}" loading="lazy" width="800" height="800"></div>
      <div class="card-body"><h3>${escape(p.name)}</h3><p>${escape(findCategory(p.category).name)}</p></div>
    </a>`;

  window.Site = { COMPANY, icon, escape, toast, params, findProduct, findCategory, productCard, searchBox, reveal };

  mountParts();
  reveal();
})();
