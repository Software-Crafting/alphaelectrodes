/* Product list: range filter (side list on desktop, select on mobile), search and the card grid.
   ?range=ID on the address opens one range; the choice is kept in the address so it can be shared. */
(() => {
  const { categories, products } = window.CATALOGUE;
  const { escape, findCategory, params, productCard, icon, searchBox } = window.Site;

  const grid = document.querySelector('[data-products]');
  const list = document.querySelector('[data-filter-list]');
  const select = document.querySelector('[data-filter-select]');
  const search = document.querySelector('[data-search]');
  const count = document.querySelector('[data-count]');
  const title = document.querySelector('[data-range-title]');
  const intro = document.querySelector('[data-range-intro]');

  let range = findCategory(params.get('range')) ? params.get('range') : 'all';

  const ranges = [{ id: 'all', name: 'All products' }, ...categories];
  const total = (id) => (id === 'all' ? products.length : products.filter((p) => p.category === id).length);
  list.innerHTML = ranges.map((c) => `<li><button type="button" data-range="${c.id}">${escape(c.name)}<span>${total(c.id)}</span></button></li>`).join('');
  select.innerHTML = ranges.map((c) => `<option value="${c.id}">${escape(c.name)} (${total(c.id)})</option>`).join('');

  function empty(query) {
    const where = findCategory(range);
    const actions = [
      query && '<button class="btn secondary" type="button" data-clear-search>Clear search</button>',
      where && '<button class="btn secondary" type="button" data-range="all">Show all products</button>',
      '<a class="btn" href="enquiry.html">Ask our team</a>',
    ].filter(Boolean).join('');
    return `
      <div class="empty">
        ${icon('not-found', 'ai xl')}
        <h3>No products found</h3>
        <p>Nothing matches ${query ? `&ldquo;${escape(query)}&rdquo;` : 'this filter'}${where ? ` in ${escape(where.name)}` : ''}. Check the spelling, try a grade number like 7018, or ask us.</p>
        <div class="btn-row">${actions}</div>
      </div>`;
  }

  function render() {
    const words = search.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const shown = products.filter((p) => (range === 'all' || p.category === range)
      && words.every((w) => `${p.name} ${p.fullName} ${p.applications} ${p.characteristics}`.toLowerCase().includes(w)));
    grid.innerHTML = shown.length ? shown.map(productCard).join('') : empty(search.value.trim());
    count.textContent = `${shown.length} ${shown.length === 1 ? 'product' : 'products'}`;

    const current = findCategory(range);
    title.textContent = current ? current.name : 'Products';
    intro.textContent = current ? current.summary : 'Electrodes and filler wires for fabrication, maintenance and heavy industry.';
    document.title = `${current ? current.name : 'Products'} | Alpha Arc`;
    list.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.range === range)));
    select.value = range;
  }

  function choose(id) {
    range = id;
    const url = new URL(location.href);
    if (id === 'all') url.searchParams.delete('range'); else url.searchParams.set('range', id);
    history.replaceState(null, '', url);
    render();
    /* after a filter change, bring the top of the list back into view */
    const top = grid.closest('.catalogue');
    if (top.getBoundingClientRect().top < 0) top.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  list.addEventListener('click', (event) => {
    const button = event.target.closest('[data-range]');
    if (button) choose(button.dataset.range);
  });
  select.addEventListener('change', () => choose(select.value));
  const box = searchBox(search, render);
  grid.addEventListener('click', (event) => {
    if (event.target.closest('[data-clear-search]')) box.clear();
    const all = event.target.closest('[data-range]');
    if (all) choose(all.dataset.range);
  });
  render();
})();
