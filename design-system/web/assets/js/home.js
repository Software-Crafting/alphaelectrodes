/* Home page: one card per product range, and the most asked for grades. */
(() => {
  const { categories, products } = window.CATALOGUE;
  const { icon, escape, findProduct, productCard } = window.Site;
  const count = (id) => products.filter((p) => p.category === id).length;

  document.querySelector('[data-ranges]').innerHTML = categories.map((c) => `
    <a class="card range-card" href="products.html?range=${c.id}">
      ${icon(c.id, 'ai lg')}
      <h3>${escape(c.name)}</h3>
      <span>${count(c.id)} ${count(c.id) === 1 ? 'product' : 'products'}</span>
    </a>`).join('');

  /* one everyday grade from each main range; Alpha Arc to confirm their best sellers */
  const POPULAR = [
    'mild-steel-general-purpose-electrodes-alpha-6013',
    'low-hydrogen-electrodes-for-mild-alpha-7018',
    'hard-facing-electrodes-alpha-hard-600',
    'stainless-steel-electrodes-alpha-308l',
    'cast-iron-electrodes-alpha-castalloy-nickel',
    'stainless-steel-filler-wire-for-tig-welding-alpha-tig-316l',
    'mig-filler-wires-co2-mig-wire-i-weld',
    'flux-cored-wire-victor-e71t-1',
  ];
  document.querySelector('[data-popular]').innerHTML = POPULAR.map(findProduct).map(productCard).join('');
})();
