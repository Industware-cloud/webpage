# Industware presentation site

GitHub Pages serves the committed HTML directly. No server runtime or deployment changes are needed.

## Updating the site

Use Node.js 22+ from the repository root. No npm dependencies are required.

1. Edit company content in `index.html` outside the generated cards, solutions, languages and alternates markers.
2. Edit products in `data/products.js` and solution guides and the customer reference in `data/guides.json`.
3. Run `node generate.cjs` to refresh the cards, individual pages, compatibility page and sitemap. Commit the generated files along with their sources. Remove obsolete HTML manually if retiring a slug.
4. Run `node generate.cjs --check` to detect stale output and preview using `python3 -m http.server 8080`.

Each product has a static `<id>.html` URL. Old `product.html?id=<id>` bookmarks redirect in JavaScript and display a list of product links when scripting is disabled. The generator uses the shared renderers in `script.js`. Keep the canonical host consistent with CNAME and robots.txt.

## German and Czech pages

The English homepage is the template. The generator produces full German
and Czech homepages at `de.html` and `cs.html`, with matching subpages
named `<id>-de.html` and `<id>-cs.html`. Language links keep the page topic.

- For homepage body text, update the English keys in `data/home.de.json`
  and `data/home.cs.json`. Collapse whitespace and use literal ampersands.
- Edit page metadata, navigation and common headings in `data/labels.json`.
- Translate each guide in both `data/guides.<lang>.json` files.
- Supply each product's copy in `data/<id>.<lang>.json`. Keep lists in the
  same order as the English source. Icons, names, logos and mockup IDs are shared.
  Translate mockup labels in `data/mockups.<lang>.json`.
- Run the generator and its check after edits. Check all three homepages and
  follow a language switch from a product and a guide before publishing.

## Add a product

Append an object to the exported array in `data/products.js` and regenerate. Supply a short page title and a search description for the new product.

```js
{
  id: "my-product",                 // unique slug → my-product.html
  icon: "route",                    // card icon when no `logo` is set (see ICONS)
  logo: "assets/my-logo.svg",       // optional — logo shown instead of icon+name
  badge: "New",                     // optional — small label on the card
  name: "My Product",
  subtitle: "Short descriptor",     // optional
  tagline: "One punchy line.",      // optional (also the card blurb)
  summary: "The what-it-does paragraph…",   // optional
  tags: ["Tag A", "Tag B"],         // optional chips (first 4 shown on the card)
  tiers: [                          // optional "how it works" columns
    { icon: "monitor", name: "…", text: "…" },
  ],
  flow: [                           // optional numbered workflow steps
    { title: "Define", text: "…" },
  ],
  capabilities: [                   // optional capability cards
    { icon: "route", title: "…", text: "…" },
  ],
  benefits: ["…", "…"],             // optional outcome bullets
  mockups: ["dashboard"],           // optional — which UI mockups to show
}
```

Use unique lowercase slugs containing letters, digits and hyphens. Include a name for each product.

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
- `insights` — intelligence dashboard: OEE ring, loss breakdown, insight feed
- `flowChat` — intelligence assistant chat with a next-best-action recommendation

To add a new mockup, add a renderer function to the `MOCKUPS` map (and, for a
standard caption, an entry in `MOCKUP_CAPTIONS`), then reference its key from a
product's `mockups` array.

## Design notes

- Brand-neutral industrial identity: industrial blue `#2563eb`, steel/cyan
  `#0e7490`, deep-slate dark bands. Defined as CSS custom properties at the top
  of `styles.css`.
- Chart/KPI colors use a colorblind-safe data palette validated with the
  `dataviz` skill's palette validator.
- Use generic placeholder data in all product mockups.
