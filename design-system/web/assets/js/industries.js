/* Industries we supply: the jobs, ranges and grades come from the applications on each product page.
   Used by industries.html and by product pages ("Used in"). */
(() => {
  window.INDUSTRIES = [
    { id: 'power', name: 'Power', job: 'Boiler tubes, steam pipelines, pressure vessels and tanks.', photo: 'power.jpg', ranges: ['creep-resisting', 'low-hydrogen', 'tig-wire', 'stainless'], grades: ['Alpha 7018', 'Alpha 8018 B2', 'Alpha 9018 B3', 'I Weld CO2 MIG Wire'] },
    { id: 'cement', name: 'Cement', job: 'Crusher hammers, worn parts and cast iron housings.', photo: 'cement.jpg', ranges: ['hard-facing', 'cast-iron', 'cutting'], grades: ['Alpha Hard 600', 'Alpha Hard I', 'Alpha Hard III LH', 'Alpha Castalloy Nickel'] },
    { id: 'sugar', name: 'Sugar', job: 'Cane cutting knives, process tanks and general repairs.', photo: 'sugar.jpg', ranges: ['hard-facing', 'stainless', 'general-purpose'], grades: ['Alpha Hard 600', 'Alpha Hard 600 LH', 'Alpha Hard I', 'Alpha Hard III LH'] },
    { id: 'construction', name: 'Construction', job: 'Structural steel, bridges, cranes and site fabrication.', photo: 'construction.jpg', ranges: ['general-purpose', 'low-hydrogen', 'high-tensile', 'mig-wire'], grades: ['Alpha 6013', 'Alpha 7018', 'Alpha 8018 W', 'I Weld CO2 MIG Wire'] },
    { id: 'mining', name: 'Mining', job: 'Crusher hammers, mine rails and earth moving parts.', photo: 'mining.jpg', ranges: ['hard-facing', 'high-tensile', 'cutting'], grades: ['Alpha Hard 600', 'Alpha Hard II', 'Alpha Hard V', 'Alpha 7018'] },
    { id: 'paper', name: 'Pulp and paper', job: 'Tanks, vessels, acid resisting coils and pipe fittings.', photo: 'paper.jpg', ranges: ['stainless', 'tig-wire', 'cast-iron'], grades: ['Alpha 316', 'Alpha 316L', 'Alpha TIG 316L', 'Alpha Castalloy Nickel'] },
  ];
})();
