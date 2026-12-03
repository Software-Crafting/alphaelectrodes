/* Enquiry forms: product rows (product, size, quantity, unit), validation and saving.
   A form opts in with data-enquiry="product | bulk | dealer | catalogue | contact".
   A product list opts in with <div data-items></div>; ?product=SLUG on the page address fills the first row. */
(() => {
  const { CATALOGUE } = window;
  const { icon, escape, params } = window.Site;

  /* Standard sizes by product kind. Alpha Arc to confirm what each grade is made in. */
  const KINDS = {
    electrode: { sizes: ['2.0 mm', '2.5 mm', '3.15 mm', '4.0 mm', '5.0 mm'], units: ['kg', 'packets'] },
    tig: { sizes: ['1.6 mm', '2.0 mm', '2.4 mm', '3.15 mm'], units: ['kg', 'packets'] },
    wire: { sizes: ['0.8 mm', '1.0 mm', '1.2 mm', '1.6 mm'], units: ['kg', 'spools'] },
    saw: { sizes: ['2.0 mm', '2.5 mm', '3.15 mm', '4.0 mm', '5.0 mm'], units: ['kg', 'coils'] },
    tungsten: { sizes: ['1.6 mm', '2.4 mm', '3.2 mm'], units: ['pieces', 'packets'] },
  };
  const KIND_OF = { 'tig-wire': 'tig', 'mig-wire': 'wire', 'flux-cored': 'wire', aluminium: 'wire', 'saw-wire': 'saw', tungsten: 'tungsten' };
  const kindOf = (product) => KINDS[KIND_OF[product?.category] ?? 'electrode'];

  const productOptions = CATALOGUE.categories.map((c) => {
    const options = CATALOGUE.products.filter((p) => p.category === c.id)
      .map((p) => `<option value="${p.slug}">${escape(p.name)}</option>`).join('');
    return `<optgroup label="${escape(c.name)}">${options}</optgroup>`;
  }).join('');
  const optionList = (values, selected) => values.map((v) => `<option${v === selected ? ' selected' : ''}>${v}</option>`).join('');

  let rowCount = 0;
  function rowHtml(qtyLabel) {
    rowCount += 1;
    const id = `item-${rowCount}`;
    return `
      <div class="item-row">
        <div class="field"><label for="${id}-product">Product</label>
          <select id="${id}-product" data-role="product" required><option value="">Choose a product</option>${productOptions}</select></div>
        <div class="field"><label for="${id}-size">Size</label>
          <select id="${id}-size" data-role="size"><option>Not sure</option></select></div>
        <div class="field"><label for="${id}-qty">${qtyLabel}</label>
          <input id="${id}-qty" data-role="qty" type="number" inputmode="numeric" min="1" step="1" required></div>
        <div class="field"><label for="${id}-unit">Unit</label>
          <select id="${id}-unit" data-role="unit">${optionList(KINDS.electrode.units)}</select></div>
        <button class="remove" type="button" aria-label="Remove this product">${icon('trash')}</button>
      </div>`;
  }

  function fitRowToProduct(row) {
    const product = window.Site.findProduct(row.querySelector('[data-role="product"]').value);
    const kind = kindOf(product);
    row.querySelector('[data-role="size"]').innerHTML = `<option>Not sure</option>${optionList(kind.sizes)}`;
    row.querySelector('[data-role="unit"]').innerHTML = optionList(kind.units);
  }

  function setupItems(box) {
    const list = document.createElement('div');
    list.className = 'items';
    const add = document.createElement('button');
    add.type = 'button';
    add.className = 'add-item';
    add.innerHTML = `${icon('plus')}Add another product`;
    box.append(list, add);

    const refresh = () => {
      const rows = list.querySelectorAll('.item-row');
      rows.forEach((r) => { r.querySelector('.remove').disabled = rows.length === 1; });
    };
    const addRow = (slug) => {
      list.insertAdjacentHTML('beforeend', rowHtml(box.dataset.qtyLabel ?? 'Quantity'));
      const row = list.lastElementChild;
      if (slug && window.Site.findProduct(slug)) {
        row.querySelector('[data-role="product"]').value = slug;
        fitRowToProduct(row);
      }
      refresh();
      return row;
    };

    list.addEventListener('change', (event) => {
      if (event.target.dataset.role === 'product') fitRowToProduct(event.target.closest('.item-row'));
    });
    list.addEventListener('click', (event) => {
      const remove = event.target.closest('.remove');
      if (!remove || remove.disabled) return;
      remove.closest('.item-row').remove();
      refresh();
    });
    add.addEventListener('click', () => addRow().querySelector('select').focus());

    const preset = params.get('product');
    addRow(preset);
  }

  function readItems(form) {
    return [...form.querySelectorAll('.item-row')].map((row) => {
      const slug = row.querySelector('[data-role="product"]').value;
      return {
        slug,
        name: window.Site.findProduct(slug)?.name ?? '',
        size: row.querySelector('[data-role="size"]').value,
        qty: row.querySelector('[data-role="qty"]').value,
        unit: row.querySelector('[data-role="unit"]').value,
      };
    });
  }

  /* ---------- validation ---------- */
  const labelOf = (el) => (el.labels?.[0]?.textContent ?? el.name ?? 'this field').replace(/\(optional\)/i, '').trim().toLowerCase();
  function messageFor(el) {
    const v = el.validity;
    if (v.valueMissing) return el.tagName === 'SELECT' ? `Choose ${labelOf(el)}.` : `Enter ${labelOf(el)}.`;
    if (v.typeMismatch && el.type === 'email') return 'Enter an email address like name@company.com.';
    if (v.patternMismatch || v.customError) return el.dataset.message || `Check ${labelOf(el)}.`;
    if (v.rangeUnderflow || v.stepMismatch || v.badInput) return 'Enter a whole number, 1 or more.';
    return '';
  }
  function showError(el, message) {
    const field = el.closest('.field') ?? el.parentElement;
    let error = field.querySelector('.error');
    if (!message) { error?.remove(); el.removeAttribute('aria-invalid'); return; }
    if (!error) {
      error = document.createElement('span');
      error.className = 'error';
      error.id = `${el.id}-error`;
      field.append(error);
    }
    error.textContent = message;
    el.setAttribute('aria-invalid', 'true');
    el.setAttribute('aria-describedby', error.id);
  }
  function checkPhone(el) {
    if (el.type !== 'tel' || !el.value) return;
    const digits = el.value.replace(/\D/g, '');
    el.setCustomValidity(digits.length >= 10 && digits.length <= 13 ? '' : 'phone');
  }
  function validate(form) {
    let first = null;
    form.querySelectorAll('input, select, textarea').forEach((el) => {
      if (!el.id) return;
      checkPhone(el);
      const message = el.checkValidity() ? '' : messageFor(el);
      showError(el, message);
      if (message && !first) first = el;
    });
    const group = form.querySelector('[data-require-one]');
    if (group) {
      const ticked = group.querySelector('input:checked');
      group.querySelector('.error')?.remove();
      if (!ticked) {
        group.insertAdjacentHTML('beforeend', `<span class="error">${group.dataset.requireOne}</span>`);
        first ??= group.querySelector('input');
      }
    }
    first?.focus();
    return !first;
  }

  /* ---------- submit ---------- */
  const STANDARD = ['name', 'company', 'phone', 'email', 'city', 'message'];
  function collect(form) {
    const data = new FormData(form);
    const enquiry = { type: form.dataset.enquiry, items: form.querySelector('[data-items]') ? readItems(form) : [], details: {} };
    STANDARD.forEach((key) => { enquiry[key] = (data.get(key) ?? '').toString().trim(); });
    for (const key of new Set(data.keys())) {
      if (STANDARD.includes(key)) continue;
      const label = form.querySelector(`[name="${key}"]`)?.dataset.label ?? key;
      enquiry.details[label] = data.getAll(key).join(', ');
    }
    return enquiry;
  }

  document.querySelectorAll('[data-items]').forEach(setupItems);
  /* Demo switch: send any form without the checks, so a walkthrough can skip typing. Kept across pages. */
  const SKIP_KEY = 'alphaarc.skipChecks';
  const skipChecks = () => localStorage.getItem(SKIP_KEY) === 'on';
  function addSkipSwitch(form) {
    const foot = form.querySelector('.form-foot');
    const id = `skip-${form.dataset.enquiry}`;
    foot.insertAdjacentHTML('afterbegin', `
      <label class="switch" for="${id}">
        <input id="${id}" type="checkbox" role="switch" data-skip${skipChecks() ? ' checked' : ''}>
        <span class="switch-track" aria-hidden="true"></span>
        <span>Skip checks <span class="optional">(demo)</span></span>
      </label>`);
    form.querySelector('[data-skip]').addEventListener('change', (event) => {
      localStorage.setItem(SKIP_KEY, event.target.checked ? 'on' : 'off');
      if (event.target.checked) form.querySelectorAll('[aria-invalid="true"]').forEach((el) => showError(el, ''));
      form.querySelector('[data-require-one] .error')?.remove();
    });
  }

  document.querySelectorAll('form[data-enquiry]').forEach((form) => {
    form.noValidate = true;
    addSkipSwitch(form);
    form.addEventListener('input', (event) => {
      if (event.target.getAttribute('aria-invalid') === 'true') { checkPhone(event.target); if (event.target.checkValidity()) showError(event.target, ''); }
    });
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!skipChecks() && !validate(form)) return;
      const button = form.querySelector('[type="submit"]');
      button.disabled = true;
      button.textContent = 'Sending';
      const record = window.Enquiries.add(collect(form));
      const next = new URL('thanks.html', location.href);
      next.searchParams.set('ref', record.ref);
      location.href = next.href;
    });
  });

  window.Forms = { kindOf };
})();
