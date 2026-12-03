/* Enquiry tracker for the sales team: every form lands here with status New, the team moves it along. */
(() => {
  const { STATUSES, TYPES } = window.Enquiries;
  const { escape, toast } = window.Site;
  const body = document.querySelector('[data-rows]');
  const stats = document.querySelector('[data-stats]');
  const byStatus = document.querySelector('[data-filter-status]');
  const byType = document.querySelector('[data-filter-type]');
  const search = document.querySelector('[data-filter-search]');

  byStatus.innerHTML = `<option value="">All statuses</option>${STATUSES.map((s) => `<option>${s}</option>`).join('')}`;
  byType.innerHTML = `<option value="">All types</option>${Object.entries(TYPES).map(([k, v]) => `<option value="${k}">${v}</option>`).join('')}`;

  const date = (iso) => new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
  const products = (e) => (e.items?.length
    ? e.items.map((i) => `${escape(i.name)}<span class="sub">${escape(i.size)} · ${escape(i.qty)} ${escape(i.unit)}</span>`).join('')
    : `<span class="sub">${escape(e.details?.['Ranges to stock'] || e.details?.['Data sheet'] || e.message || 'No products listed')}</span>`);

  function render() {
    const all = window.Enquiries.all();
    const count = (fn) => all.filter(fn).length;
    stats.innerHTML = `
      <div><strong>${all.length}</strong><span>All enquiries</span></div>
      <div><strong>${count((e) => e.status === 'New')}</strong><span>New, not yet called</span></div>
      <div><strong>${count((e) => e.status === 'Quoted' || e.status === 'Sample sent')}</strong><span>Quoted or sample sent</span></div>
      <div><strong>${count((e) => e.status === 'Confirmed')}</strong><span>Confirmed orders</span></div>`;

    const words = search.value.trim().toLowerCase();
    const shown = all.filter((e) => (!byStatus.value || e.status === byStatus.value)
      && (!byType.value || e.type === byType.value)
      && (!words || JSON.stringify(e).toLowerCase().includes(words)));

    body.innerHTML = shown.length ? shown.map((e) => `
      <tr>
        <td class="num"><a href="thanks.html?ref=${e.ref}">${e.ref}</a><span class="sub">${date(e.createdAt)}${e.sample ? ' · sample row' : ''}</span></td>
        <td><strong>${escape(e.company || e.name)}</strong><span class="sub">${escape(e.company ? e.name : '')}${e.city ? ` · ${escape(e.city)}` : ''}</span><span class="sub">${escape(e.phone)}</span></td>
        <td>${TYPES[e.type]}</td>
        <td>${products(e)}</td>
        <td><label class="visually-hidden" for="s-${e.ref}">Status for ${e.ref}</label>
          <select id="s-${e.ref}" data-ref="${e.ref}">${STATUSES.map((s) => `<option${s === e.status ? ' selected' : ''}>${s}</option>`).join('')}</select></td>
      </tr>`).join('')
      : '<tr><td colspan="5" class="center muted" style="padding:40px">No enquiries match these filters.</td></tr>';
  }

  body.addEventListener('change', (event) => {
    const ref = event.target.dataset.ref;
    if (!ref) return;
    window.Enquiries.setStatus(ref, event.target.value);
    toast(`${ref} marked ${event.target.value.toLowerCase()}`);
    render();
  });
  [byStatus, byType].forEach((el) => el.addEventListener('change', render));
  window.Site.searchBox(search, render);
  document.querySelector('[data-reset]').addEventListener('click', () => {
    window.Enquiries.reset();
    toast('Demo data reset');
    render();
  });
  render();
})();
