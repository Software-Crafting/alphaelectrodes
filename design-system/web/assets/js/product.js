/* One product page for every grade: product.html?id=SLUG. */
(() => {
  const { products } = window.CATALOGUE;
  const { escape, findCategory, findProduct, params, icon } = window.Site;
  const main = document.querySelector('main');
  const product = findProduct(params.get('id'));

  if (!product) {
    main.innerHTML = `
      <section class="page-head"><div class="wrap">
        <h1>Product not found</h1>
        <p>The link may be old. Every grade is listed on the products page.</p>
        <div class="btn-row"><a class="btn" href="products.html">View all products</a></div>
      </div></section>`;
    return;
  }

  const range = findCategory(product.category);
  const related = products.filter((p) => p.category === product.category && p.slug !== product.slug).slice(0, 4);
  const block = (heading, text) => (text ? `<div class="detail-block"><h2>${heading}</h2><p>${escape(text)}</p></div>` : '');
  const types = product.types ? `
    <div class="detail-block"><h2>Types</h2><div class="types">
      ${product.types.map((t) => `<div><h3>${escape(t.title)}</h3><p>${escape(t.text)}</p></div>`).join('')}
    </div></div>` : '';

  document.title = `${product.name} | ${range.name} | Alpha Arc`;
  document.querySelector('meta[name="description"]').content = `${product.fullName}. ${product.characteristics}`.slice(0, 160);

  main.innerHTML = `
    <section class="page-head">
      <div class="wrap">
        <h1>${escape(product.name)}</h1>
        <p>${escape(product.fullName)}</p>
      </div>
    </section>

    <section class="section tight">
      <div class="wrap product">
        <div class="product-photo"><img src="${product.image}" alt="${escape(product.name)}" width="800" height="800"></div>
        <div>
          ${block('What it is', product.characteristics)}
          ${block('Where it is used', product.applications)}
          ${types}
          <div class="detail-block">
            <h2>Details</h2>
            <table class="spec"><tbody>
              <tr><th scope="row">Range</th><td>${escape(range.name)}</td></tr>
              <tr><th scope="row">Brand</th><td>${escape(product.brand)}</td></tr>
              <tr><th scope="row">Made at</th><td>Loni, Ghaziabad (Delhi NCR)</td></tr>
              <tr><th scope="row">Sizes and packing</th><td>Shared with your quote</td></tr>
            </tbody></table>
          </div>
          <div class="actions">
            <a class="btn" href="enquiry.html?product=${product.slug}">Send an enquiry for ${escape(product.name)}</a>
            <a class="btn secondary" href="bulk.html?product=${product.slug}">${icon('plus')}Monthly requirement</a>
            <a class="btn secondary" href="catalogue.html?product=${product.slug}">${icon('mail')}Request data sheet</a>
          </div>
        </div>
      </div>
    </section>

    ${related.length ? `
    <section class="section alt">
      <div class="wrap">
        <div class="section-head"><h2>More in ${escape(range.name)}</h2></div>
        <div class="grid cols-4">
          ${related.map(window.Site.productCard).join('')}
        </div>
      </div>
    </section>` : ''}`;
})();
