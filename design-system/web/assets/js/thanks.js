/* Confirmation page for every form: thanks.html?ref=AA-YYMM-NNNN.
   Shows the reference, what was sent and, for the demo, the two emails the real build sends. */
(() => {
  const { escape, findProduct, icon, COMPANY } = window.Site;
  const { TYPES } = window.Enquiries;
  const box = document.querySelector('[data-thanks]');
  const record = window.Enquiries.get(window.Site.params.get('ref'));

  if (!record) {
    box.innerHTML = `<div class="done-head">${icon('approved', 'ai xl')}<h1>Thank you</h1>
      <p>We could not find this enquiry in this browser, but nothing is lost if you saw a reference number.</p>
      <div class="btn-row" style="margin-top:28px"><a class="btn" href="index.html">Back to home</a></div></div>`;
    return;
  }

  const HEADINGS = {
    product: ['Enquiry sent', 'Our sales team will call you with the price, packing and delivery date.'],
    bulk: ['Requirement received', 'Our sales team will call your purchase team to agree prices and dates.'],
    dealer: ['Application received', 'Our sales team will call you to talk about your area and the ranges you want to stock.'],
    catalogue: ['Request received', 'We will email it to you shortly.'],
    contact: ['Message sent', 'We reply to messages on working days, Monday to Saturday.'],
  };
  const [heading, next] = HEADINGS[record.type] ?? HEADINGS.contact;
  /* forms sent with checks skipped may have empty fields */
  const firstName = record.name?.split(' ')[0] || 'there';
  const sheetProduct = findProduct(record.details?.['Data sheet']);
  const sheetName = sheetProduct ? `${sheetProduct.name} data sheet` : 'Alpha Arc catalogue';
  const attachment = record.type === 'catalogue' ? `
      <a class="attachment" href="catalogue-print.html${sheetProduct ? `?product=${sheetProduct.slug}` : ''}" target="_blank" rel="noopener">
        ${icon('file')}<span>${escape(sheetName)} (PDF)</span></a>` : '';

  const sentItems = (record.items ?? []).filter((i) => i.slug);
  const items = sentItems.length ? `
    <div class="table-wrap"><table class="table">
      <thead><tr><th>Product</th><th>Size</th><th>Quantity</th></tr></thead>
      <tbody>${sentItems.map((i) => `<tr><td><strong>${escape(i.name)}</strong></td><td>${escape(i.size)}</td><td class="num">${escape(i.qty)} ${escape(i.unit)}</td></tr>`).join('')}</tbody>
    </table></div>` : '';

  const facts = [
    ['Name', record.name], ['Company', record.company], ['Phone', record.phone], ['Email', record.email], ['City', record.city],
    ...Object.entries(record.details ?? {}).filter(([key]) => key !== 'Data sheet'),
    ['Message', record.message],
  ].filter(([, value]) => value);

  const itemLines = sentItems.map((i) => `• ${i.name}, ${i.size}, ${i.qty} ${i.unit}`).join('\n');
  const toBuyer = record.email ? `
    <div class="email-preview">
      <header>To <strong>${escape(record.email)}</strong> · Subject <strong>We have your ${TYPES[record.type].toLowerCase()}, ${record.ref}</strong></header>
      <div class="body">Dear ${escape(firstName)},

Thank you for contacting Alpha Arc. Your reference is ${record.ref}.
${itemLines ? `\nYou asked about:\n${escape(itemLines)}\n` : ''}
${escape(record.type === 'catalogue' ? `Your ${sheetName} is attached.` : next)}

Alpha Arc Pvt. Ltd.
${COMPANY.phones[0].label} · ${COMPANY.email}</div>${attachment}
    </div>` : '';
  const toTeam = `
    <div class="email-preview">
      <header>To <strong>${COMPANY.email}</strong> · Subject <strong>New ${TYPES[record.type].toLowerCase()} from ${escape(record.company || record.name)}, ${escape(record.city || '')}</strong></header>
      <div class="body">${escape(record.name)}${record.company ? `, ${escape(record.company)}` : ''}
Phone ${escape(record.phone || 'not given')}${itemLines ? `\n\n${escape(itemLines)}` : ''}

Open in the enquiry tracker to update the status.</div>
    </div>`;

  document.title = `${heading} | Alpha Arc`;
  box.innerHTML = `
    <div class="done-head">
      ${icon(record.type === 'catalogue' ? 'catalogue' : 'approved', 'ai xl')}
      <h1>${heading}</h1>
      <p>Thank you, ${escape(firstName)}. ${record.type === 'catalogue' ? `We will email the ${escape(sheetName)} to ${escape(record.email || 'you')} shortly.` : escape(next)}</p>
      <span class="ref">Your reference: <strong>${record.ref}</strong></span>
    </div>

    <div class="summary">
      <h2 class="center" style="font-size:1.25rem;margin-bottom:16px">What you sent</h2>
      ${items}
      <table class="spec" style="margin-top:${items ? '16px' : '0'}"><tbody>
        ${facts.map(([k, v]) => `<tr><th scope="row">${escape(k)}</th><td>${escape(v)}</td></tr>`).join('')}
      </tbody></table>
    </div>

    <div class="summary">
      <h2 class="center" style="font-size:1.25rem">Emails sent automatically</h2>
      <p class="center muted" style="margin-top:6px">In the live site these go out the moment the form is sent.</p>
      ${toBuyer}${toTeam}
    </div>

    <div class="btn-row" style="margin-top:40px">
      <a class="btn secondary" href="products.html">Back to products</a>
      <a class="btn secondary" href="enquiries.html">See it in the team tracker</a>
    </div>`;
})();
