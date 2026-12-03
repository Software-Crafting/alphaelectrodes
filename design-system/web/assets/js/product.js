/* One product page for every grade: product.html?id=SLUG.
   Text comes from the product data; class, process, current and approvals from specs.js;
   positions, hardness and deposit efficiency are read from the product's own text. */
(() => {
  const { products } = window.CATALOGUE;
  const { escape, findCategory, findProduct, params, icon, productCard } = window.Site;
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
  const spec = window.SPECS[product.name] ?? {};
  const text = `${product.characteristics} ${product.applications}`;

  /* facts stated in the product's own text */
  const positions = /all positions?/i.test(text) ? 'All positions' : '';
  const hardnessMatch = text.match(/(\d{2,3})\s*BHN/i) ?? text.match(/(\d{2})\s*HRC/i);
  const hardness = hardnessMatch ? `${hardnessMatch[1]} ${/HRC/i.test(hardnessMatch[0]) ? 'HRC' : 'BHN'}` : '';
  const efficiency = text.match(/efficiency is (\d+)\s*%/i)?.[1];

  /* applications: from the Applications text, or the "Typical applications include" sentence */
  const typical = product.characteristics.match(/Typical applications? (?:include|are)s?\s*(.+?)\.?$/i);
  const about = typical ? product.characteristics.slice(0, typical.index).trim() : product.characteristics;
  const usesText = (product.applications || typical?.[1] || '').replace(/\betc\.?$/i, '').replace(/\.$/, '');
  const uses = usesText.split(/,\s*|\s+and\s+/).map((u) => u.trim()).filter(Boolean)
    .map((u) => u.charAt(0).toUpperCase() + u.slice(1));
  const usesAsList = uses.length >= 3 && uses.every((u) => u.length <= 70);

  const facts = [
    ['Classification', spec.standard?.replace(/^AWS A5\.\d+\s*/, '')],
    ['Process', spec.process],
    ['Current', spec.current],
    ['Shielding gas', spec.gas],
    ['Positions', positions],
    ['Deposit hardness', hardness],
  ].filter(([, v]) => v).slice(0, 4);

  const rows = [
    ['Range', range.name],
    ['Brand', product.brand],
    ['Standard', spec.standard],
    ['Process', spec.process],
    ['Current and polarity', spec.current],
    ['Shielding gas', spec.gas],
    ['Welding positions', positions],
    ['Deposit hardness', hardness],
    ['Deposit efficiency', efficiency && `About ${efficiency}%`],
    ['Made at', 'Loni, Ghaziabad (Delhi NCR)'],
    ['Sizes and packing', 'Shared with your quote'],
  ].filter(([, v]) => v);

  const usedIn = window.INDUSTRIES.filter((ind) => ind.grades.includes(product.name) || ind.ranges.includes(product.category));
  const related = products.filter((p) => p.category === product.category && p.slug !== product.slug).slice(0, 4);

  document.title = `${product.name} | ${range.name} | Alpha Arc`;
  document.querySelector('meta[name="description"]').content = `${product.fullName}. ${product.characteristics}`.slice(0, 160);

  main.innerHTML = `
    <section class="page-head">
      <div class="wrap">
        <h1>${escape(product.name)}</h1>
        <p>${escape(range.name)} · ${escape(product.brand)} brand</p>
      </div>
    </section>

    <section class="section tight">
      <div class="wrap product">
        <div class="product-photo"><img src="${product.image}" alt="${escape(product.name)}" width="800" height="800"></div>
        <div>
          ${about ? `<p class="lead">${escape(about)}</p>` : ''}
          ${facts.length ? `<dl class="key-facts">${facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${escape(v)}</dd></div>`).join('')}</dl>` : ''}
          <div class="actions">
            <a class="btn" href="enquiry.html?product=${product.slug}">Send an enquiry for ${escape(product.name)}</a>
            <a class="btn secondary" href="bulk.html?product=${product.slug}">${icon('plus')}Monthly requirement</a>
            <a class="btn secondary" href="catalogue.html?product=${product.slug}">${icon('mail')}Request data sheet</a>
          </div>

          ${uses.length ? `
          <div class="detail-block">
            <h2>Where it is used</h2>
            ${usesAsList ? `<ul class="uses">${uses.map((u) => `<li>${icon('check')}${escape(u)}</li>`).join('')}</ul>` : `<p>${escape(usesText)}.</p>`}
          </div>` : ''}

          ${product.types ? `
          <div class="detail-block"><h2>Types</h2><div class="types">
            ${product.types.map((t) => `<div><h3>${escape(t.title)}</h3><p>${escape(t.text)}</p></div>`).join('')}
          </div></div>` : ''}

          <div class="detail-block">
            <h2>Specification</h2>
            <table class="spec"><tbody>${rows.map(([k, v]) => `<tr><th scope="row">${k}</th><td>${escape(v)}</td></tr>`).join('')}</tbody></table>
          </div>

          ${spec.approvals ? `
          <div class="detail-block">
            <h2>Approvals for this grade</h2>
            <ul class="uses">${spec.approvals.map((a) => `<li>${icon('check')}${escape(a)}</li>`).join('')}</ul>
            <a class="link" style="margin-top:12px" href="quality.html">See the approval letters ${icon('arrow-right')}</a>
          </div>` : ''}

          ${usedIn.length ? `
          <div class="detail-block">
            <h2>Industries that use it</h2>
            <div class="used-in">${usedIn.map((ind) => `<a href="industries.html#${ind.id}">${icon(ind.id, 'ai sm')}${escape(ind.name)}</a>`).join('')}</div>
          </div>` : ''}
        </div>
      </div>
    </section>

    ${related.length ? `
    <section class="section">
      <div class="wrap">
        <div class="section-head"><h2>More in ${escape(range.name)}</h2></div>
        <div class="grid cols-4">${related.map(productCard).join('')}</div>
      </div>
    </section>` : ''}`;
})();
