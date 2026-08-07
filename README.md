# Industware presentation site

A single-page static site presenting **Industware** — an industrial software
company building customer-specific production systems and integrations for
manufacturing and automotive operations, and developing its own products:
**IndustVera** (production execution) and **IndustFlow** (manufacturing data
and analytics).

Available in English, German and Czech. No framework and no server-side code —
static HTML/CSS/JS, generated from locale files by a dependency-free Node script.

## Build

**All copy lives in `locales/`. The HTML files are generated — never edit them
by hand, they are overwritten.** After changing a locale (or the markup in
`build.js`), regenerate and commit the output:

```bash
node build.js
```

## Preview

Serve the folder from its root — shared assets are referenced with
root-absolute paths, so opening `index.html` via `file://` will not load them:

```bash
python3 -m http.server 8080
# or: npx serve .
```

Then visit http://localhost:8080 (`/de/` and `/cs/` for the other languages).

## Structure

```
industware-site/
  build.js            The generator. Owns all markup. Run `node build.js`.
  locales/en.json     THE EXTENSION POINT — every string on the site, plus the
  locales/de.json     product catalogue, one file per language.
  locales/cs.json
  styles.css          Design system, layout, cards, and all mockup/device frames.
  script.js           Icons, nav, the card renderer, and the detail renderer.
  assets/             logo.svg (Industware company mark), favicon.svg,
                      industflow-logo.svg (and any other product logos).

  GENERATED — do not edit:
  index.html          English home page: hero, #capabilities, #projects,
                      #products (cards in #products-grid), #model,
                      #references, #building, #contact.
  product.html        Product DETAIL page. Renders one product from the
                      ?id=<slug> in the URL, e.g. product.html?id=industvera.
  de/, cs/            The same two pages per language.
  data/products.*.js  Product catalogue + UI strings for one language.
```

## Languages

To add a language, copy a locale file, translate the values (keep every key),
and add its code to `LOCALES` in `build.js` — that array also sets the order of
the switcher in the navigation. Each locale declares its own `base` (`/de/`),
which the generator uses for URLs and `script.js` uses to keep in-page links
inside the current language.

`hreflang` alternates, `og:locale` and per-language `canonical` tags are emitted
automatically for every page.

> **Not translated:** the interiors of the UI mockups (menu labels, KPI titles,
> chart axes) stay in English on every language, the way product screenshots
> usually do. Their captions *are* translated.

> **Logos:** `assets/logo.svg` and `assets/industflow-logo.svg` are clean vector
> re-creations of the brand marks. If you have the official logo files, just
> replace these two (keep the same filenames) — no code change needed.

Each product automatically gets **both** a card on the home page and its own
detail page at `product.html?id=<id>`. There is no per-product HTML file to copy.

## Add a product

A product is one object in the `products_data` array of **every** locale file.
Add it to each language, run `node build.js`, and a card appears on that
language's home page with its detail page working immediately.

```jsonc
{
  "id": "my-product",               // unique slug → product.html?id=my-product
  "icon": "route",                  // card icon when no `logo` is set (see ICONS)
  "logo": "assets/my-logo.svg",     // optional — logo shown instead of icon+name
  "badge": "New",                   // optional — small label on the card
  "name": "My Product",
  "subtitle": "Short descriptor",   // optional
  "tagline": "One punchy line.",    // optional (also the card blurb)
  "summary": "The what-it-does paragraph…",  // optional
  "tags": ["Tag A", "Tag B"],       // optional chips (first 4 shown on the card)
  "tiers": [                        // optional "how it works" columns
    { "icon": "monitor", "name": "…", "text": "…" }
  ],
  "flow": [                         // optional numbered workflow steps
    { "title": "Define", "text": "…" }
  ],
  "capabilities": [                 // optional capability cards
    { "icon": "route", "title": "…", "text": "…" }
  ],
  "benefits": ["…", "…"],           // optional outcome bullets
  "mockups": ["dashboard"]          // optional — which UI mockups to show
}
```

`id`, `icon`, `logo` and `mockups` are structural — keep them identical across
languages. Everything else is copy and should be translated.

Every field is optional except `id` and `name`; sections whose data is omitted
are simply not rendered. A bad or missing `?id=` shows a friendly "not found"
message with a link back to the home page.

### Writing style

Keep copy understandable for a mixed audience — from managers to engineers.
Avoid product-internal jargon and specific technology names on customer-facing
text; describe what something *does* for the user, not how it's built.

### Icons

`icon` values are keys in the `ICONS` map at the top of `script.js`. Available
keys include: `factory`, `plug`, `spark`, `monitor`, `server`, `tablet`,
`route`, `grid`, `gauge`, `clipboard`, `shield`, `refresh`, `globe`, `scale`,
`check`. To add a new icon, add a `key: '<svg-path-markup>'` entry to that map.

### Mockups ("screenshots")

The `mockups` array picks which anonymized UI mockups to render, in order.
Supported keys, defined in the `MOCKUPS` map in `script.js`:

- `dashboard` — management console with KPI tiles + bar chart + nav
- `stepEditor` — procedure editor with draggable step rows
- `terminal` — shop-floor touchscreen showing a guided step
- `aiAgent` — AI assistant chat with a result table
- `insights` — analytics dashboard: OEE ring, loss breakdown, deviation feed
- `flowChat` — analytics assistant chat, answering from the trusted data model

To add a new mockup, add a renderer function to the `MOCKUPS` map in
`script.js`, add a caption under `ui.captions` in **every** locale file, then
reference its key from a product's `mockups` array.

## Design notes

- Brand-neutral industrial identity: industrial blue `#2563eb`, steel/cyan
  `#0e7490`, deep-slate dark bands. Defined as CSS custom properties at the top
  of `styles.css`.
- Chart/KPI colors use a colorblind-safe data palette validated with the
  `dataviz` skill's palette validator.
- **No customer or third-party names** appear anywhere — the mockups use generic
  placeholder data only (Product A, Line 1, Station 04, etc.).
