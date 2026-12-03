/* Enquiries for the demo, kept in this browser's localStorage.
   In the real build each enquiry is saved on the server, the buyer gets a confirmation email
   and the sales team gets an alert; the tracker page reads from the same place. */
(() => {
  const KEY = 'alphaarc.enquiries.v1';
  const STATUSES = ['New', 'Quoted', 'Sample sent', 'Confirmed', 'Closed'];
  const TYPES = {
    product: 'Product enquiry',
    bulk: 'Monthly requirement',
    dealer: 'Dealer enquiry',
    catalogue: 'Catalogue request',
    contact: 'Message',
  };

  /* sample rows so the tracker is not empty on first open; marked so they can be told apart */
  const daysAgo = (n) => new Date(Date.now() - n * 86400000).toISOString();
  const SAMPLES = [
    { ref: 'AA-2611-0412', type: 'bulk', status: 'Quoted', createdAt: daysAgo(6), name: 'Rakesh Gupta', company: 'Gupta Structurals', city: 'Faridabad', phone: '98110 00000', email: '', items: [{ slug: 'low-hydrogen-electrodes-for-mild-alpha-7018', name: 'Alpha 7018', size: '3.15 mm', qty: '1500', unit: 'kg' }, { slug: 'mild-steel-general-purpose-electrodes-alpha-6013', name: 'Alpha 6013', size: '2.5 mm', qty: '800', unit: 'kg' }], message: 'Monthly supply from January.', sample: true },
    { ref: 'AA-2611-0418', type: 'dealer', status: 'New', createdAt: daysAgo(4), name: 'Harpreet Singh', company: 'Singh Hardware Store', city: 'Ludhiana', phone: '98150 00000', email: '', items: [], message: 'We sell electrodes and cutting tools. Want to stock Alpha and Victor.', sample: true },
    { ref: 'AA-2612-0421', type: 'product', status: 'Sample sent', createdAt: daysAgo(3), name: 'Anil Verma', company: 'Verma Engineering Works', city: 'Ghaziabad', phone: '99990 00000', email: '', items: [{ slug: 'hard-facing-electrodes-alpha-hard-600', name: 'Alpha Hard 600', size: '4.0 mm', qty: '200', unit: 'kg' }], message: 'For crusher hammers.', sample: true },
    { ref: 'AA-2612-0425', type: 'product', status: 'Confirmed', createdAt: daysAgo(2), name: 'Priya Nair', company: 'Sunrise Process Equipment', city: 'Noida', phone: '98710 00000', email: '', items: [{ slug: 'stainless-steel-filler-wire-for-tig-welding-alpha-tig-316l', name: 'Alpha TIG 316L', size: '2.4 mm', qty: '50', unit: 'kg' }], message: '', sample: true },
    { ref: 'AA-2612-0430', type: 'catalogue', status: 'New', createdAt: daysAgo(1), name: 'Sanjay Mehta', company: 'Mehta Boilers', city: 'Kanpur', phone: '94150 00000', email: '', items: [], message: '', sample: true },
  ];

  const read = () => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY));
      return Array.isArray(saved) ? saved : SAMPLES.slice();
    } catch {
      return SAMPLES.slice();
    }
  };
  const write = (list) => localStorage.setItem(KEY, JSON.stringify(list));

  const newRef = () => {
    const now = new Date();
    const yymm = `${String(now.getFullYear()).slice(2)}${String(now.getMonth() + 1).padStart(2, '0')}`;
    return `AA-${yymm}-${String(Math.floor(1000 + Math.random() * 9000))}`;
  };

  function add(enquiry) {
    const record = { ...enquiry, ref: newRef(), status: 'New', createdAt: new Date().toISOString() };
    write([record, ...read()]);
    return record;
  }

  function setStatus(ref, status) {
    if (!STATUSES.includes(status)) throw new Error(`Unknown status: ${status}`);
    write(read().map((e) => (e.ref === ref ? { ...e, status } : e)));
  }

  const get = (ref) => read().find((e) => e.ref === ref);
  const reset = () => localStorage.removeItem(KEY);

  window.Enquiries = { STATUSES, TYPES, all: read, add, get, setStatus, reset };
})();
