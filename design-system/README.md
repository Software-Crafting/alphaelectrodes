# Alpha Arc website demo

Clickable demo of a new alphaelectrodes.com, built in plain HTML, CSS and JavaScript (no framework, no build step).
Company facts, products and photos come from the current site, crawled on 3 December 2026 (`docs/inspiration/`, not in git).

## Open it

```
cd design-system/web
python3 -m http.server 8765 --bind 127.0.0.1
```

Then open http://127.0.0.1:8765/. Opening `index.html` straight from the file system also works.

## Structure

```
design-system/
  web/
    index.html ... thanks.html   one file per page
    assets/css/site.css          the one stylesheet: colours, type, layout, components
    assets/js/icons.js           the site's own icons (see icons.html)
    assets/js/catalogue.js       57 products in 15 ranges, generated from the crawl
    assets/js/site.js            header, footer, menu, toast, reveal on scroll, shared helpers
    assets/js/carousel.js        home hero carousel
    assets/js/home.js            home ranges and popular grades
    assets/js/products.js        product list, filter and search
    assets/js/product.js         one product page for every grade (product.html?id=SLUG)
    assets/js/store.js           enquiries saved in localStorage for the demo
    assets/js/forms.js           enquiry forms: product rows, validation, saving
    assets/js/thanks.js          confirmation page with the two automatic emails
    assets/js/tracker.js         enquiry tracker for the sales team
    assets/img/                  photos, product shots, approval logos, certificates
  tests/e2e.mjs                  browser test of every page and form
```

## Test

With the server running: `node design-system/tests/e2e.mjs`. It drives headless Chrome through the DevTools
Protocol, so it needs Google Chrome and Node 22 or later, and nothing else.

## Design rules

Light mode only. Solid colours, no gradients. No italics, pills, badges or eyebrow labels. Section headings centred,
bands full width. Borders instead of shadows. Short, quiet transitions; the carousel and reveal respect reduced motion.
Home, About, Industries, Quality, Dealers and Contact open on a photo, with the header see-through over it;
products, forms and the tracker open on a plain heading so the content comes first. Font: IBM Plex Sans. Brand green `#17703D` matches the green the company already uses.

## To confirm with Alpha Arc

- Size lists in the forms are the standard sizes for each product kind (for example 2.5, 3.15, 4.0 mm for electrodes).
- The old site gives one or two paragraphs per product and no specifications. Product pages add the AWS class,
  process, current and shielding gas that follow from each grade's class (`assets/js/specs.js`), and approvals from
  the approval letters. Alpha Arc to confirm, and to send real data sheets (chemistry, mechanical properties, sizes).
- Popular grades on the home page are one everyday grade per range, not real sales figures.
- Customer logos and approvals are the ones shown on the current site.
- Approval details on the Quality page come from the letters on the current site, some of them old: BHEL 2014,
  RDSO audit 2018 (next audit was due 2023), Director of Boilers UP valid to January 2021, ISO certificate to July 2021.
  Get current copies before launch.
- The sample rows in the enquiry tracker are made up and marked as samples.
