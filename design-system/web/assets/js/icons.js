/* Alpha Arc icons, drawn for this site (no icon library).
   Two kinds:
   - Pictures (48 x 48): dark outline in currentColor, filled from the palette below. Each one shows the thing it
     stands for: an electrode over a weld, a drying oven, a wire spool, a crusher hammer, a cooling tower.
   - Glyphs (24 x 24, names start with ui-): one colour, for arrows, menu, search and contact marks.
   Use <svg class="ai"><use href="#ai-NAME"/></svg> for pictures and <svg class="ic"><use href="#ai-ui-NAME"/></svg>
   for glyphs. Every icon is shown on icons.html. */
(() => {
  const C = {
    green: '#1E8449', greenSoft: '#D4EEDC', amber: '#F3A43A', amberSoft: '#FDE5BC', red: '#E2553D',
    blue: '#3A86C8', blueSoft: '#D5E8F6', steel: '#8F9BA7', steelSoft: '#E3E8ED', flux: '#ECE4D2',
    copper: '#C97A43', copperSoft: '#F2D7C2', stone: '#CDBFA8', tungsten: '#B3BCC5', white: '#FFFFFF',
  };
  const col = (c) => C[c] ?? c;
  const fill = (c) => `fill="${col(c)}" stroke="currentColor" stroke-width="2" stroke-linejoin="round"`;
  const line = (w = 2) => `fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;
  const tint = (c, w = 2) => `fill="none" stroke="${col(c)}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;
  const solid = (c) => `fill="${col(c)}"`;

  /* a straight bar with an outline: a dark wide stroke under a coloured narrower one */
  const rod = (x1, y1, x2, y2, c, w = 7) => {
    const d = `M${x1} ${y1}L${x2} ${y2}`;
    return `<path d="${d}" stroke="currentColor" stroke-width="${w}" stroke-linecap="round"/>`
      + `<path d="${d}" stroke="${col(c)}" stroke-width="${w - 3.2}" stroke-linecap="round"/>`;
  };
  /* a stick electrode: flux coating from the arc tip (x1, y1) to (x2, y2), bare core wire on to (x3, y3) */
  const electrode = (x1, y1, x2, y2, x3, y3) => rod(x2, y2, x3, y3, 'steelSoft', 4.6) + rod(x1, y1, x2, y2, 'flux', 7.4);
  /* short rays around a point, angles in degrees (0 = right, 90 = down) */
  const spark = (cx, cy, angles, r1 = 3.5, r2 = 7) => angles.map((a) => {
    const t = (a * Math.PI) / 180;
    const p = (r) => `${(cx + r * Math.cos(t)).toFixed(1)} ${(cy + r * Math.sin(t)).toFixed(1)}`;
    return `<path d="M${p(r1)}L${p(r2)}" ${tint('amber', 2)}/>`;
  }).join('') + `<circle cx="${cx}" cy="${cy}" r="2.2" ${solid('amber')}/>`;
  /* a gear outline with n flat teeth */
  const gear = (cx, cy, ro, ri, n) => {
    const step = (Math.PI * 2) / n;
    const pt = (r, a) => `${(cx + r * Math.cos(a)).toFixed(2)} ${(cy + r * Math.sin(a)).toFixed(2)}`;
    let d = '';
    for (let k = 0; k < n; k += 1) {
      const a = k * step;
      d += `${k ? 'L' : 'M'}${pt(ri, a - step * 0.3)}L${pt(ro, a - step * 0.18)}L${pt(ro, a + step * 0.18)}L${pt(ri, a + step * 0.3)}`;
    }
    return `${d}Z`;
  };
  /* a flame, centred on x, bottom at y */
  const flame = (x, y) => `<path d="M${x} ${y - 14}c3 4 5 6.2 5 9a5 5 0 0 1-10 0c0-2.8 2-5 5-9z" ${fill('red')}/>`
    + `<path d="M${x} ${y - 8}c1.6 2 2.5 3 2.5 4.3a2.5 2.5 0 0 1-5 0c0-1.3 1-2.3 2.5-4.3z" ${solid('amber')}/>`;
  /* a wire spool seen from the front */
  const spool = (wire) => `<circle cx="24" cy="22" r="19" ${fill('steelSoft')}/>`
    + `<circle cx="24" cy="22" r="14" ${fill(wire)}/>`
    + `<circle cx="24" cy="22" r="10.5" ${tint('white', 1.2)} opacity=".55"/>`
    + `<circle cx="24" cy="22" r="6.5" ${fill('white')}/>`
    + `<circle cx="24" cy="22" r="2.2" ${fill('steelSoft')}/>`;

  const ART = {
    /* ---------- product ranges ---------- */
    'general-purpose': `
      <path d="M4 33h17v9H4zM27 33h17v9H27z" ${fill('steelSoft')}/>
      <path d="M18 33.5c2-3.8 10-3.8 12 0" ${fill('amber')}/>
      ${electrode(27, 23, 37, 8, 41.5, 2.5)}
      ${spark(24, 28, [150, 200, 250, 330], 4, 8)}`,
    'low-hydrogen': `
      <path d="M15 8.5c-1.6-1.6 1.6-3 0-4.6M24 8.5c-1.6-1.6 1.6-3 0-4.6M33 8.5c-1.6-1.6 1.6-3 0-4.6" ${tint('red')}/>
      <rect x="5" y="11" width="38" height="29" rx="3" ${fill('greenSoft')}/>
      <rect x="9.5" y="15" width="29" height="15.5" rx="1.5" ${fill('white')}/>
      ${rod(14, 19, 34, 19, 'flux', 5)}${rod(14, 22.8, 34, 22.8, 'flux', 5)}${rod(14, 26.6, 34, 26.6, 'flux', 5)}
      <circle cx="14" cy="35" r="2.6" ${fill('amber')}/>
      <path d="M21 35h17" ${line()}/>
      <path d="M10 40v3.5M38 40v3.5" ${line()}/>`,
    'high-tensile': `
      <rect x="11" y="16" width="26" height="16" rx="1.5" ${fill('greenSoft')}/>
      <path d="M11 20h26M11 28h26" ${line(1.6)}/>
      <rect x="22.5" y="15" width="3" height="18" rx="1" ${fill('amber')}/>
      <path d="M8.5 24H2.5M6 20.5 2.5 24 6 27.5M39.5 24h6M42 20.5l3.5 3.5-3.5 3.5" ${tint('blue', 2.4)}/>`,
    'creep-resisting': `
      <rect x="4" y="9" width="40" height="13" rx="2" ${fill('steelSoft')}/>
      <path d="M8 12.6h11M29 12.6h11" ${tint('white', 2)}/>
      <rect x="22" y="8" width="4" height="15" rx="1" ${fill('amber')}/>
      ${flame(13, 42)}${flame(24, 42)}${flame(35, 42)}`,
    cryogenic: `
      <rect x="13" y="4" width="22" height="36" rx="11" ${fill('blueSoft')}/>
      <path d="M17.5 40v4.5M30.5 40v4.5M14 44.5h20" ${line()}/>
      <path d="M24 15.5v15M17.5 19.2l13 7.6M17.5 26.8l13-7.6" ${tint('blue', 2.2)}/>
      <path d="M21.6 16.6 24 18.6l2.4-2M21.6 29.4 24 27.4l2.4 2" ${tint('blue', 1.6)}/>`,
    stainless: `
      <path d="M14 5c2.6 3.3 3.8 5.2 3.8 6.8a3.8 3.8 0 0 1-7.6 0C10.2 10.2 11.4 8.3 14 5zM30 3c2.6 3.3 3.8 5.2 3.8 6.8a3.8 3.8 0 0 1-7.6 0C26.2 8.2 27.4 6.3 30 3z" ${fill('blueSoft')}/>
      <path d="M12 18.5l-2 2.5M16 18.5l2 2.5M28 16.5l-2 2.5M32 16.5l2 2.5" ${tint('blue', 1.6)}/>
      <rect x="4" y="25" width="40" height="13" rx="2" ${fill('steelSoft')}/>
      <path d="M8 28.6h11M29 28.6h11" ${tint('white', 2)}/>
      <rect x="22" y="24" width="4" height="15" rx="1" ${fill('amber')}/>
      <path d="M40 15.5v5M37.5 18h5" ${tint('blue', 1.6)}/>`,
    'hard-facing': `
      <rect x="20" y="3" width="8" height="12" rx="1.5" ${fill('steel')}/>
      <rect x="8" y="13" width="32" height="13" rx="2" ${fill('steelSoft')}/>
      <rect x="8" y="23" width="32" height="5.5" rx="1.5" ${fill('amber')}/>
      <circle cx="24" cy="18.5" r="2.4" ${fill('white')}/>
      <path d="M5 44l3.5-7 6.5.8 2.5 6.2zM19 44l3-6h6.5l3 6zM33 44l2.5-5 6 .6L44 44z" ${fill('stone')}/>
      <path d="M14 31.5l-1.6 2.6M24 31.5v3M34 31.5l1.6 2.6" ${tint('amber')}/>`,
    'cast-iron': `
      <path d="${gear(24, 24, 20, 16, 10)}" ${fill('steelSoft')}/>
      <circle cx="24" cy="24" r="6.5" ${fill('white')}/>
      <path d="M31.5 9.5l-1.8 3.6 2.4 2.6-2.2 3" ${line(1.8)}/>
      <path d="M29.9 18.7l-1.4 2.2" ${tint('amber', 3.6)}/>
      <path d="M12 34l3.5-1.5 1 3.4 3.4-.6" ${tint('amber', 3.2)}/>`,
    cutting: `
      <path d="M4 31h15.5c1.2 4.5 7.8 4.5 9 0H44v10H4z" ${fill('steelSoft')}/>
      <path d="M19.5 31c1.2 4.5 7.8 4.5 9 0" ${tint('red', 2.2)}/>
      ${electrode(26, 24, 37, 8, 41, 2.5)}
      ${spark(22, 28, [160, 200, 235, 270], 4, 8)}`,
    'tig-wire': `
      ${rod(5, 37, 33, 9, 'steelSoft', 5)}${rod(10, 41, 38, 13, 'steelSoft', 5)}${rod(15, 45, 43, 17, 'steelSoft', 5)}
      ${rod(29.5, 12.5, 33, 9, 'amber', 6)}${rod(34.5, 16.5, 38, 13, 'amber', 6)}${rod(39.5, 20.5, 43, 17, 'amber', 6)}`,
    'mig-wire': `
      ${spool('copper')}
      <path d="M36.5 30.5c3 3.5 5 7.5 6 13" ${tint('copper', 2.4)}/>`,
    'flux-cored': `
      ${spool('steel')}
      <circle cx="37" cy="36" r="9" ${fill('white')}/>
      <circle cx="37" cy="36" r="5.6" ${fill('steel')}/>
      <circle cx="37" cy="36" r="3.4" ${solid('amber')}/>
      <circle cx="36" cy="35" r=".8" ${solid('white')}/><circle cx="38.3" cy="36.8" r=".8" ${solid('white')}/>`,
    aluminium: `
      <circle cx="24" cy="22" r="19" ${fill('steelSoft')}/>
      <circle cx="24" cy="22" r="14" ${fill('#D2D9E0')}/>
      <circle cx="24" cy="22" r="9" ${fill('white')}/>
      <text x="24" y="25.6" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" font-weight="700" fill="currentColor">Al</text>
      <path d="M36.5 30.5c3 3.5 5 7.5 6 13" ${tint('steel', 2.4)}/>`,
    'saw-wire': `
      ${rod(24, 3, 24, 24, 'copper', 4.8)}
      <rect x="4" y="32" width="40" height="9" ${fill('steelSoft')}/>
      <path d="M37 32.5c1.6-3 5.4-3 7 0" ${fill('amber')}/>
      <path d="M8 32c3-7.5 9-11.5 16-11.5S37 24.5 40 32z" ${fill('amberSoft')}/>
      <circle cx="16" cy="28.5" r="1.1" ${solid('amber')}/><circle cx="22" cy="25" r="1.1" ${solid('amber')}/>
      <circle cx="28" cy="27.5" r="1.1" ${solid('amber')}/><circle cx="33" cy="29.5" r="1.1" ${solid('amber')}/>
      <circle cx="21" cy="30" r="1.1" ${solid('amber')}/>`,
    tungsten: `
      ${[10, 17, 24, 31, 38].map((x) => rod(x, 9, x, 41, 'tungsten', 6)).join('')}
      ${[['green', 10], ['red', 17], ['amber', 24], ['steel', 31], ['white', 38]].map(([c, x]) => rod(x, 7, x, 13, c, 6)).join('')}`,

    /* ---------- industries ---------- */
    power: `
      <path d="M5 42c4-9 4-19 2-28h14c-2 9-2 19 2 28z" ${fill('steelSoft')}/>
      <path d="M8 11c-1.6-2.8 1.2-5.6 4-4.6 1-2.8 6-2.8 7 0 2.6-.8 4.8 2 3.2 4.6z" ${fill('white')}/>
      <path d="M35 6l-8 15h6l-3 15 11-18h-6.5L39 6z" ${fill('amber')}/>
      <path d="M3 42h42" ${line()}/>`,
    cement: `
      <path d="M4 10a6 3 0 0 1 12 0v18l-6 6-6-6z" ${fill('greenSoft')}/>
      <path d="M19 14a6 3 0 0 1 12 0v14l-6 6-6-6z" ${fill('greenSoft')}/>
      <path d="M5.5 31v11M14.5 31v11M20.5 31v11M29.5 31v11" ${line()}/>
      <path d="M33 42l11-28" ${line(2.4)}/>
      <rect x="36.5" y="25" width="5" height="4" rx=".8" transform="rotate(-68 39 27)" ${fill('steel')}/>
      <rect x="40" y="16" width="5" height="4" rx=".8" transform="rotate(-68 42.5 18)" ${fill('steel')}/>
      <path d="M3 42h42" ${line()}/>`,
    sugar: `
      <rect x="8" y="10" width="6" height="32" rx="3" ${fill('greenSoft')}/>
      <rect x="17" y="5" width="6" height="37" rx="3" ${fill('greenSoft')}/>
      <path d="M8 20h6M8 31h6M17 16h6M17 28h6" ${line(1.6)}/>
      <path d="M14 15c5-2 9-6 11-12M23 22c4-2 8-2 11 0M8 25C4 22 3 18 3 14" ${tint('green', 2.2)}/>
      <rect x="29" y="33" width="9" height="9" rx="1" ${fill('white')}/>
      <rect x="35" y="27" width="9" height="9" rx="1" ${fill('white')}/>`,
    construction: `
      <rect x="10" y="9" width="5" height="33" ${fill('amber')}/>
      <path d="M10 15l5 6-5 6 5 6-5 6" ${line(1.4)}/>
      <rect x="5" y="6" width="38" height="4.5" rx="1" ${fill('amber')}/>
      <rect x="15" y="10.5" width="6" height="5" rx="1" ${fill('white')}/>
      <path d="M36 10.5v12" ${line(1.6)}/>
      <rect x="28.5" y="22.5" width="15" height="6" rx="1" ${fill('steelSoft')}/>
      <path d="M3 42h42" ${line()}/>`,
    mining: `
      ${rod(31, 10, 43, 3, 'amber', 6)}
      <path d="M9 8h23l4 10-6 14H15C8 26 7 18 9 8z" ${fill('amber')}/>
      <path d="M16 32l2 5 2-5M21.5 32l2 5 2-5M27 32l2 5 2-5" ${fill('steelSoft')}/>
      <path d="M4 45l3-5.5h6l2.5 5.5zM31 45l2.5-6 6 .5L43 45z" ${fill('stone')}/>`,
    paper: `
      <path d="M32 9H10a6 11 0 0 0 0 22h22" ${fill('white')}/>
      <ellipse cx="32" cy="20" rx="6" ry="11" ${fill('white')}/>
      <ellipse cx="32" cy="20" rx="3.6" ry="6.6" ${tint('steel', 1.3)}/>
      <ellipse cx="32" cy="20" rx="1.6" ry="2.8" ${fill('blueSoft')}/>
      <path d="M10 31L4 43h28l6-12" ${fill('blueSoft')}/>`,

    /* ---------- company and buying ---------- */
    approved: `
      <rect x="7" y="4" width="27" height="35" rx="2.5" ${fill('white')}/>
      <path d="M12.5 11h16M12.5 16.5h16M12.5 22h9" ${tint('steel', 2)}/>
      <path d="M27.5 37.5 25 46l4.2-2.5 2.8 3.5 1-8" ${fill('amber')}/>
      <path d="M36.5 37.5 39 46l-4.2-2.5L32 47" ${fill('amber')}/>
      <circle cx="32" cy="32" r="8.5" ${fill('green')}/>
      <path d="M28.3 32.2l2.6 2.6 4.8-5" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`,
    lab: `
      <rect x="3" y="33" width="32" height="8" ${fill('steelSoft')}/>
      <path d="M5 33q3-3.5 6 0t6 0 6 0 6 0 6 0" ${tint('amber', 3)}/>
      ${rod(35.5, 26, 43.5, 34, 'steel', 6.5)}
      <circle cx="28" cy="18" r="11" ${fill('blueSoft')}/>
      <path d="M19.5 19q4.2-5 8.4 0t8.4 0" ${tint('amber', 3)}/>
      <path d="M22 12.5a7.5 7.5 0 0 1 5-3" ${tint('white', 2)}/>`,
    factory: `
      <path d="M4 42V24l10-7v7l10-7v7l10-7v25z" ${fill('greenSoft')}/>
      <rect x="35" y="8" width="7" height="34" ${fill('steelSoft')}/>
      <path d="M35 13h7" ${line(1.6)}/>
      <rect x="8" y="29" width="5" height="5" ${fill('white')}/>
      <rect x="17" y="29" width="5" height="5" ${fill('white')}/>
      <rect x="26" y="29" width="5" height="5" ${fill('white')}/>
      <path d="M2 42h44" ${line()}/>`,
    dealer: `
      <rect x="7" y="17" width="34" height="25" ${fill('white')}/>
      <path d="M5 9h38l-1 9H6z" ${fill('green')}/>
      <path d="M12.5 9.5v8M20 9.5v8M28 9.5v8M35.5 9.5v8" fill="none" stroke="#fff" stroke-width="3"/>
      <path d="M5 9h38l-1 9H6z" ${line()}/>
      <rect x="11" y="25" width="9" height="17" ${fill('steelSoft')}/>
      <rect x="24" y="24" width="13" height="10" rx="1" ${fill('blueSoft')}/>
      <rect x="26.5" y="28" width="3.5" height="6" ${fill('amber')}/><rect x="31" y="29.5" width="3.5" height="4.5" ${fill('green')}/>
      <path d="M3 42h42" ${line()}/>`,
    monthly: `
      <path d="M12 4v6M28 4v6" ${line()}/>
      <rect x="4" y="8" width="32" height="31" rx="3" ${fill('white')}/>
      <path d="M4 11a3 3 0 0 1 3-3h26a3 3 0 0 1 3 3v6H4z" ${fill('green')}/>
      <path d="M10 23h3M18.5 23h3M27 23h3M10 30.5h3M18.5 30.5h3" ${tint('steel', 2.4)}/>
      <circle cx="35" cy="35" r="10" ${fill('amberSoft')}/>
      <path d="M30.5 34a5 5 0 0 1 8.5-3M39.5 36a5 5 0 0 1-8.5 3" ${line(1.8)}/>
      <path d="M39 27.6V31h-3.4M31 42.4V39h3.4" ${line(1.8)}/>`,
    catalogue: `
      <rect x="7" y="4" width="27" height="36" rx="2.5" ${fill('greenSoft')}/>
      <path d="M11 4v36" ${line(1.6)}/>
      ${electrode(16, 30, 25, 15, 28.5, 10)}
      <circle cx="35" cy="36" r="9" ${fill('green')}/>
      <path d="M35 31.5v8.5M31.4 36.6 35 40l3.6-3.4" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`,
    enquiry: `
      <rect x="6" y="7" width="27" height="36" rx="2.5" ${fill('white')}/>
      <rect x="13" y="3.5" width="13" height="7" rx="1.5" ${fill('steelSoft')}/>
      <rect x="10.5" y="16" width="4.5" height="4.5" rx="1" ${fill('greenSoft')}/>
      <rect x="10.5" y="25" width="4.5" height="4.5" rx="1" ${fill('greenSoft')}/>
      <path d="M19 18.3h9M19 27.3h7" ${tint('steel', 2)}/>
      ${rod(29, 41, 42, 24, 'amber', 6.5)}
      <path d="M29 41l-2.8 4.5 4.6-2.2" ${fill('flux')}/>`,
    sample: `
      <path d="M24 5l18 8.5-18 8.5-18-8.5z" ${fill('amberSoft')}/>
      <path d="M6 13.5v20.5l18 9V22z" ${fill('amber')}/>
      <path d="M42 13.5v20.5l-18 9V22z" ${fill('#F8CB84')}/>
      <path d="M15 9.2l18 8.6v7" ${tint('white', 2.6)}/>
      <path d="M15 9.2l18 8.6v7" ${line(1.2)} opacity=".35"/>`,
    dispatch: `
      <rect x="3" y="11" width="26" height="22" rx="1.5" ${fill('green')}/>
      <path d="M29 18h8.5l6.5 7.5V33H29z" ${fill('greenSoft')}/>
      <path d="M31.5 21h4.8l4 4.5h-8.8z" ${fill('white')}/>
      <circle cx="11" cy="35" r="4.2" ${fill('steelSoft')}/>
      <circle cx="36" cy="35" r="4.2" ${fill('steelSoft')}/>
      <path d="M9 17.5h13M9 23h9" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/>`,
    support: `
      <path d="M9 27v-5a15 15 0 0 1 30 0v5" ${line(2.4)}/>
      <rect x="5" y="23" width="9" height="13" rx="3" ${fill('green')}/>
      <rect x="34" y="23" width="9" height="13" rx="3" ${fill('green')}/>
      <path d="M38.5 36c0 4.5-4 7-9.5 7" ${line()}/>
      <rect x="22" y="40" width="8" height="5" rx="2.5" ${fill('amber')}/>`,
    export: `
      <circle cx="22" cy="22" r="17" ${fill('blueSoft')}/>
      <ellipse cx="22" cy="22" rx="7.5" ry="17" ${line(1.6)}/>
      <path d="M5.5 17h33M5.5 27h33" ${line(1.6)}/>
      <path d="M8 40c9 6 25 5 34-6" ${tint('amber', 2.6)}/>
      <path d="M36.5 32.5 42 34l-.8 5.6" ${tint('amber', 2.6)}/>`,
    'not-found': `
      <rect x="4" y="30" width="26" height="10" rx="2" ${fill('steelSoft')}/>
      <path d="M8 35h10" ${tint('steel', 2)}/>
      ${rod(31, 29, 41, 39, 'steel', 6.5)}
      <circle cx="24" cy="19" r="12" ${fill('blueSoft')}/>
      <path d="M20 15l8 8M28 15l-8 8" ${tint('blue', 2.4)}/>
      <path d="M17 13.5a8 8 0 0 1 5-3.5" ${tint('white', 2)}/>`,
    quality: `
      <path d="M17 26l-5 17 6-3 4 5 3-12M31 26l5 17-6-3-4 5-3-12" ${fill('green')}/>
      <circle cx="24" cy="18" r="13" ${fill('amberSoft')}/>
      <circle cx="24" cy="18" r="8.5" ${fill('amber')}/>
      <path d="M24 13.2l1.5 3.1 3.4.5-2.5 2.4.6 3.4-3-1.6-3 1.6.6-3.4-2.5-2.4 3.4-.5z" fill="#fff" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/>`,
    handshake: `
      <path d="M3 17l7-4 6 3-9 15-4-2z" ${fill('steelSoft')}/>
      <path d="M45 17l-7-4-6 3 9 15 4-2z" ${fill('steelSoft')}/>
      <path d="M13 21l9-5h5l9 7-11 12c-1.6 1.6-3.6 1.4-5 0l-6-5z" ${fill('amberSoft')}/>
      <path d="M22 16l-5 5c-1.2 1.2.2 3 1.7 2.3L24 20l9 8" ${line(1.8)}/>
      <path d="M19 30l3 3M22.5 27l3 3M26 24.5l3 3" ${line(1.6)}/>`,
    savings: `
      <ellipse cx="18" cy="38" rx="12" ry="4.5" ${fill('amber')}/>
      <path d="M6 38v-5" ${line()}/><path d="M30 38v-5" ${line()}/>
      <ellipse cx="18" cy="33" rx="12" ry="4.5" ${fill('amberSoft')}/>
      <ellipse cx="18" cy="28" rx="12" ry="4.5" ${fill('amber')}/>
      <circle cx="34" cy="17" r="11" ${fill('greenSoft')}/>
      <path d="M30 12h8M30 15.5h8M31 12c5 0 5 7 0 7h-1l6 5" ${tint('green', 2)}/>`,
    leaf: `
      <path d="M40 6C22 6 9 14 9 29c0 5 2 9 5 12 18 0 27-12 26-35z" ${fill('greenSoft')}/>
      <path d="M8 44c6-12 15-22 27-30" ${tint('green', 2.4)}/>
      <path d="M17 31h9M22 24l7 1" ${tint('green', 1.8)}/>`,
    office: `
      <rect x="9" y="5" width="22" height="37" rx="1.5" ${fill('greenSoft')}/>
      <rect x="31" y="18" width="10" height="24" rx="1" ${fill('steelSoft')}/>
      <path d="M14 11h4M22 11h4M14 18h4M22 18h4M14 25h4M22 25h4M35 24h2M35 30h2" ${line(2)}/>
      <rect x="16.5" y="32" width="7" height="10" ${fill('white')}/>
      <path d="M3 42h42" ${line()}/>`,
    team: `
      <circle cx="16" cy="15" r="6" ${fill('amberSoft')}/>
      <circle cx="32" cy="15" r="6" ${fill('greenSoft')}/>
      <path d="M5 40c0-8 5-13 11-13s11 5 11 13z" ${fill('amberSoft')}/>
      <path d="M21 40c0-8 5-13 11-13s11 5 11 13z" ${fill('greenSoft')}/>`,
  };

  const UI = {
    'arrow-right': '<path d="M5 12h14M13 6l6 6-6 6"/>',
    'arrow-left': '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    'chevron-down': '<path d="M6 9l6 6 6-6"/>',
    'chevron-right': '<path d="M9 6l6 6-6 6"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.4-4.4"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    download: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
    file: '<path d="M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6"/>',
    phone: '<path d="M6.5 3.5 9.2 3.2l1.7 4.1-2.2 1.5a12.5 12.5 0 0 0 6.5 6.5l1.5-2.2 4.1 1.7-.3 2.7a2 2 0 0 1-2 1.8A16.8 16.8 0 0 1 4.7 5.5a2 2 0 0 1 1.8-2z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.8 6.8 12 13l8.2-6.2"/>',
    pin: '<path d="M12 21s7-6.1 7-11.4a7 7 0 0 0-14 0C5 14.9 12 21 12 21z"/><circle cx="12" cy="9.6" r="2.5"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 2"/>',
    print: '<path d="M7 9V3h10v6M7 17H4v-7a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v7h-3"/><path d="M7 14h10v7H7z"/>',
    external: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
    trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
  };

  const symbols = Object.entries(ART).map(([name, body]) => `<symbol id="ai-${name}" viewBox="0 0 48 48">${body}</symbol>`)
    .concat(Object.entries(UI).map(([name, body]) => `<symbol id="ai-ui-${name}" viewBox="0 0 24 24">${body}</symbol>`));
  const sprite = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  sprite.setAttribute('aria-hidden', 'true');
  sprite.style.display = 'none';
  sprite.innerHTML = symbols.join('');
  document.body.prepend(sprite);
  window.ICONS = { art: Object.keys(ART), ui: Object.keys(UI) };
})();
