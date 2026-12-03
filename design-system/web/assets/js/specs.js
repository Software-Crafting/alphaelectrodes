/* Extra facts for product pages, keyed by product name.
   - standard, process, current and gas follow from the grade's AWS class (the standard says what they are);
     a value is left out where the class is not certain from the product name.
   - approvals come from the approval letters on the current site (see quality.html).
   Positions and hardness are read from each product's own text in product.js. Alpha Arc to confirm before launch. */
(() => {
  const SMAW = 'Manual metal arc (SMAW)';
  const GTAW = 'TIG (GTAW)';
  const TIG = { process: GTAW, current: 'DC, electrode negative', gas: 'Argon' };
  const electrode = (standard, current) => ({ standard, process: SMAW, ...(current && { current }) });
  const ACDC = 'AC or DC, either polarity';
  const ACDCEP = 'AC or DC, electrode positive';

  const APPROVAL = {
    bhel: 'BHEL, High Pressure Boiler Plant, Trichy',
    boilers: 'Director of Boilers, Uttar Pradesh',
    ntpc: 'NTPC, list of welding consumables for site use',
    rdso: 'RDSO, Indian Railways (IRS M:28/2017)',
  };

  window.SPECS = {
    'Alpha 6013': { ...electrode('AWS A5.1 E6013', ACDC), approvals: [`${APPROVAL.bhel}, for structurals`, APPROVAL.boilers, APPROVAL.ntpc] },
    'Alpha 6013 S': { ...electrode('AWS A5.1 E6013', ACDC), approvals: [`${APPROVAL.rdso}, class A2`] },
    'Alpha 6013 SS': electrode('AWS A5.1 E6013', ACDC),
    'Ispat Gold 6013': electrode('AWS A5.1 E6013', ACDC),
    'Sri Ram Super 6013': electrode('AWS A5.1 E6013', ACDC),
    'Victor 6013': electrode('AWS A5.1 E6013', ACDC),
    'Alpha 7016': electrode('AWS A5.1 E7016', ACDCEP),
    'Alpha 7018': { ...electrode('AWS A5.1 E7018', ACDCEP), approvals: [`${APPROVAL.bhel}, for pressure parts`, APPROVAL.boilers] },
    'Alpha 7018-1': electrode('AWS A5.1 E7018-1', ACDCEP),
    'Alpha 7018-G': electrode('AWS A5.5 E7018-G'),
    'Alpha 8018 W': { ...electrode('AWS A5.5 E8018-W'), approvals: [`${APPROVAL.rdso}, class D`] },
    'Alpha 8018 G': electrode('AWS A5.5 E8018-G'),
    'Alpha 9016 G': electrode('AWS A5.5 E9016-G'),
    'Alpha 9018 G': electrode('AWS A5.5 E9018-G'),
    'Alpha 11018 M': electrode('AWS A5.5 E11018-M'),
    'Alpha 8018 B2': electrode('AWS A5.5 E8018-B2'),
    'Alpha 9018 B3': electrode('AWS A5.5 E9018-B3'),
    'Alpha 102': { process: SMAW, approvals: [`${APPROVAL.rdso}, class C1, developmental orders`] },
    'Alpha 7018 C2': { process: SMAW },
    'Alpha 8018 C1': electrode('AWS A5.5 E8018-C1'),
    'Alpha 308L': { ...electrode('AWS A5.4 E308L'), approvals: [`${APPROVAL.rdso}, class M2`] },
    'Alpha 310': electrode('AWS A5.4 E310'),
    'Alpha 312': electrode('AWS A5.4 E312'),
    'Alpha 316': electrode('AWS A5.4 E316'),
    'Alpha 316L': electrode('AWS A5.4 E316L'),
    'Alpha 410': electrode('AWS A5.4 E410'),
    'Alpha Hard 600': { process: SMAW },
    'Alpha Hard 600 LH': { process: SMAW },
    'Alpha Hard I': { process: SMAW },
    'Alpha Hard II': { process: SMAW },
    'Alpha Hard II LH': { process: SMAW },
    'Alpha Hard III LH': { process: SMAW },
    'Alpha Hard V': { process: SMAW },
    'Alpha Castalloy Monel': { process: SMAW },
    'Alpha Castalloy Nickel': { process: SMAW },
    'Alpha Castalloy-FN': { process: SMAW },
    'Alpha Cut Rod': { process: 'Cutting and piercing with a manual arc welding set', approvals: [`${APPROVAL.rdso}, class N1, developmental orders`] },
    'Alpha Gouging': { process: 'Gouging with a manual arc welding set', approvals: [`${APPROVAL.rdso}, class N2, developmental orders`] },
    'Alpha TIG 308L': { standard: 'AWS A5.9 ER308L', ...TIG },
    'Alpha TIG 309L': { standard: 'AWS A5.9 ER309L', ...TIG },
    'Alpha TIG 309Mo': { standard: 'AWS A5.9 ER309LMo', ...TIG },
    'Alpha TIG 310': { standard: 'AWS A5.9 ER310', ...TIG },
    'Alpha TIG 312': { standard: 'AWS A5.9 ER312', ...TIG },
    'Alpha TIG 316L': { standard: 'AWS A5.9 ER316L', ...TIG },
    'Alpha TIG 318': { standard: 'AWS A5.9 ER318', ...TIG },
    'Alpha TIG 347': { standard: 'AWS A5.9 ER347', ...TIG },
    'Alpha TIG 385': { standard: 'AWS A5.9 ER385', ...TIG },
    'I Weld CO2 MIG Wire': { standard: 'AWS A5.18 ER70S-6', process: 'MIG / MAG (GMAW)', current: 'DC, electrode positive', gas: 'CO2 or argon and CO2 mix',
      approvals: [`${APPROVAL.bhel}, for structurals`, APPROVAL.boilers] },
    'Victor CO2 MIG Wire': { process: 'MIG / MAG (GMAW)', current: 'DC, electrode positive', gas: 'CO2 or argon and CO2 mix' },
    'Victor E71T-1': { standard: 'AWS A5.20 E71T-1', process: 'Flux cored arc (FCAW)', current: 'DC, electrode positive', gas: 'CO2' },
    'Victor E71T-5': { standard: 'AWS A5.20 E71T-5', process: 'Flux cored arc (FCAW)', current: 'DC, electrode positive', gas: 'CO2' },
    'Alpha ER 1050A': { standard: 'Al 1050A (ISO 18273)', process: 'TIG and MIG', gas: 'Argon' },
    'Alpha ER 1080A': { standard: 'Al 1080A (ISO 18273)', process: 'TIG and MIG', gas: 'Argon' },
    'Alpha ER 4043': { standard: 'AWS A5.10 ER4043', process: 'TIG and MIG', gas: 'Argon' },
    'Alpha ER 4047': { standard: 'AWS A5.10 ER4047', process: 'TIG and MIG', gas: 'Argon' },
    'Alpha EL-8, EM-12K, EH-14': { standard: 'AWS A5.17 EL8, EM12K, EH14', process: 'Submerged arc (SAW)' },
    'Alpha Tungsten': { standard: 'AWS A5.12', process: GTAW, gas: 'Argon' },
  };
})();
