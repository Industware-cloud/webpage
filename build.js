#!/usr/bin/env node
/*
 * Industware site generator — no dependencies, no bundler.
 *
 *   node build.js
 *
 * Reads one locale file per language from locales/ and writes a full set of
 * static pages for each. All copy lives in the locale files; this script owns
 * the markup. Never edit the generated HTML by hand — it is overwritten.
 *
 * Output (LOCALES order decides the language switcher order):
 *   locales/en.json -> index.html          product.html          data/products.en.js
 *   locales/de.json -> de/index.html       de/product.html       data/products.de.js
 *   locales/cs.json -> cs/index.html       cs/product.html       data/products.cs.js
 *
 * styles.css, script.js and assets/ are shared by every language and are
 * referenced with root-absolute paths, so the site must be served from the
 * domain root (as it is on GitHub Pages).
 */

const fs = require("fs");
const path = require("path");

const ROOT = __dirname;
const SITE = "https://industware.com";

/* Language switcher order. A language appears once locales/<lang>.json exists. */
const LOCALES = ["en", "de", "cs"].filter(l => fs.existsSync(path.join(ROOT, "locales", `${l}.json`)));

/* ---- helpers ---- */
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const attr = s => esc(s);

const cache = new Map();
function load(lang) {
  if (!cache.has(lang)) {
    cache.set(lang, JSON.parse(fs.readFileSync(path.join(ROOT, "locales", `${lang}.json`), "utf8")));
  }
  return cache.get(lang);
}

function write(relPath, contents) {
  const full = path.join(ROOT, relPath);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, contents);
  console.log("  wrote", relPath);
}

/* An external link with a leading icon — the .ref-link pattern. */
function refLink(link, extraClass = "") {
  return `<a class="ref-link${extraClass ? " " + extraClass : ""}" href="${attr(link.href)}" target="_blank" rel="noopener">
              <span data-icon="${attr(link.icon)}"></span> ${esc(link.label)}
            </a>`;
}

/* ---- shared page furniture ---- */

function head(t, { title, description, pagePath }) {
  const canonical = SITE + pagePath;
  const alternates = LOCALES.map(lang => {
    const alt = load(lang);
    const href = SITE + alt.base + (pagePath.endsWith("product.html") ? "product.html" : "");
    return `  <link rel="alternate" hreflang="${attr(alt.lang)}" href="${attr(href)}" />`;
  }).join("\n");

  return `<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(title)}</title>
  <meta name="description" content="${attr(description)}" />
  <link rel="canonical" href="${attr(canonical)}" />
${alternates}
  <link rel="alternate" hreflang="x-default" href="${attr(SITE + (pagePath.endsWith("product.html") ? "/product.html" : "/"))}" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Industware" />
  <meta property="og:locale" content="${attr(t.lang)}" />
  <meta property="og:url" content="${attr(canonical)}" />
  <meta property="og:title" content="${attr(t.meta.ogTitle)}" />
  <meta property="og:description" content="${attr(t.meta.ogDescription)}" />
  <meta name="twitter:card" content="summary" />
  <meta name="twitter:title" content="${attr(t.meta.ogTitle)}" />
  <meta name="twitter:description" content="${attr(t.meta.ogDescription)}" />
  <link rel="icon" type="image/svg+xml" href="/assets/favicon.svg" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="/styles.css" />
</head>`;
}

/* `home` is true on the language's own home page, where anchors stay local. */
function header(t, home) {
  const prefix = home ? "" : t.base;
  const items = t.nav.items
    .map(i => `        <a href="${attr(prefix + i.href)}">${esc(i.label)}</a>`)
    .join("\n");
  const langs = LOCALES.map(lang => {
    const alt = load(lang);
    const current = alt.lang === t.lang;
    return `          <a class="lang-link${current ? " is-current" : ""}" href="${attr(alt.base)}" lang="${attr(alt.lang)}" hreflang="${attr(alt.lang)}"${current ? ' aria-current="true"' : ""}>${esc(alt.short)}</a>`;
  }).join("\n");

  return `  <header class="site-header" id="top">
    <div class="container nav">
      <a class="brand" href="${attr(home ? "#top" : t.base)}" aria-label="${attr(t.nav.brandAria)}">
        <img src="/assets/logo.svg" alt="Industware" height="34" />
      </a>
      <nav class="nav-links" aria-label="${attr(t.nav.primaryAria)}">
${items}
        <a class="nav-cta" href="${attr(prefix + t.nav.cta.href)}">${esc(t.nav.cta.label)}</a>
        <span class="lang-switch" role="group" aria-label="${attr(t.nav.languageAria)}">
${langs}
        </span>
      </nav>
      <button class="nav-toggle" aria-label="${attr(t.nav.toggleAria)}" aria-expanded="false">
        <span></span><span></span><span></span>
      </button>
    </div>
  </header>`;
}

function contactSection(t, extraClass) {
  return `    <section class="section contact${extraClass}" id="contact">
      <div class="container contact-inner">
        <h2>${esc(t.contact.h2)}</h2>
        <p>${esc(t.contact.sub)}</p>
        <a class="btn btn-primary btn-lg" href="mailto:${attr(t.contact.email)}">${esc(t.contact.cta)}</a>
        <p class="contact-note">${esc(t.contact.note)}<a href="mailto:${attr(t.contact.email)}">${esc(t.contact.email)}</a></p>
      </div>
    </section>`;
}

function footer(t, home) {
  const logo = `<img src="/assets/logo.svg" alt="Industware" height="26" />`;
  return `  <footer class="site-footer">
    <div class="container footer-inner">
      <div class="footer-brand">
        ${home ? logo : `<a href="${attr(t.base)}">${logo}</a>`}
        <p class="footer-locations"><span data-icon="pin"></span> ${esc(t.footer.locations)}</p>
      </div>
      <p class="footer-copy">© <span id="year"></span> ${esc(t.footer.copy)}</p>
    </div>
  </footer>`;
}

function scripts(t) {
  return `  <script src="/data/products.${attr(t.lang)}.js"></script>
  <script src="/script.js"></script>`;
}

/* ---- home page sections ---- */

function capabilities(t) {
  const cards = t.capabilities.items.map(c => `          <article class="value-card">
            <div class="value-icon" data-icon="${attr(c.icon)}"></div>
            <h3>${esc(c.title)}</h3>
            <p>${esc(c.text)}</p>
          </article>`).join("\n");

  return `    <!-- ===== Capabilities ===== -->
    <section class="section section-alt" id="capabilities">
      <div class="container">
        <div class="section-head wide">
          <h2>${esc(t.capabilities.h2)}</h2>
          <p>${esc(t.capabilities.sub)}</p>
        </div>
        <div class="value-grid grid-4">
${cards}
        </div>
      </div>
    </section>`;
}

function projects(t) {
  const cards = t.projects.items.map(c => `          <article class="value-card">
            <div class="value-icon" data-icon="${attr(c.icon)}"></div>
            <h3>${esc(c.title)}</h3>
            <p>${esc(c.text)}</p>${c.link ? "\n            " + refLink(c.link, "card-link") : ""}
          </article>`).join("\n");

  return `    <!-- ===== Selected projects ===== -->
    <section class="section section-lead" id="projects">
      <div class="container">
        <div class="section-head">
          <h2>${esc(t.projects.h2)}</h2>
          <p>${esc(t.projects.sub)}</p>
        </div>
        <div class="value-grid">
${cards}
        </div>
      </div>
    </section>`;
}

function products(t) {
  return `    <!-- ===== Products (cards rendered from data/products.${attr(t.lang)}.js) ===== -->
    <section class="section section-alt" id="products">
      <div class="container">
        <div class="section-head">
          <h2>${esc(t.products.h2)}</h2>
          <p>${esc(t.products.sub)}</p>
        </div>
        <div id="products-grid" class="product-cards">
          <!-- product cards injected by script.js -->
        </div>
      </div>
    </section>`;
}

function model(t) {
  const items = t.model.items.map((m, i) => `          <div class="approach-item">
            <span class="approach-num">${String(i + 1).padStart(2, "0")}</span>
            <h3>${esc(m.title)}</h3>
            <p>${esc(m.text)}</p>
          </div>`).join("\n");

  return `    <!-- ===== How products and custom engineering fit together ===== -->
    <section class="section band" id="model">
      <div class="container">
        <div class="section-head wide">
          <h2>${esc(t.model.h2)}</h2>
          <p>${esc(t.model.sub)}</p>
        </div>
        <div class="approach-grid">
${items}
        </div>
      </div>
    </section>`;
}

function references(t) {
  const c = t.references.card;
  const facts = c.facts.map(f => `              <div>
                <dt>${esc(f.dt)}</dt>
                <dd>${esc(f.dd)}</dd>
              </div>`).join("\n");

  return `    <!-- ===== Production reference ===== -->
    <section class="section" id="references">
      <div class="container">
        <div class="section-head">
          <h2>${esc(t.references.h2)}</h2>
          <p>${esc(t.references.sub)}</p>
        </div>
        <div class="ref-grid single">
          <article class="ref-card">
            <div class="ref-icon"><span data-icon="${attr(c.icon)}"></span></div>
            <span class="ref-label">${esc(c.label)}</span>
            <h3>${esc(c.title)}</h3>
            <p>${c.bodyHtml}</p>
            <dl class="case-facts">
${facts}
            </dl>
            ${refLink(c.link)}
          </article>
        </div>
      </div>
    </section>`;
}

function building(t) {
  const groups = t.building.groups.map(g => {
    const items = g.items.map(i => `              <li>${esc(i)}</li>`).join("\n");
    const link = g.link ? "\n            " + refLink(g.link) : "";
    const examples = g.examples
      ? `\n            <p class="ref-examples-label">${esc(g.examplesLabel)}</p>
            <div class="ref-examples">
${g.examples.map(e => `              <a class="ref-chip" href="${attr(e.href)}" target="_blank" rel="noopener">
                <span data-icon="${attr(e.icon)}"></span> ${esc(e.label)}
              </a>`).join("\n")}
            </div>`
      : "";

    return `          <div class="build-group">
            <h3 class="build-status ${attr(g.status)}">${esc(g.title)}</h3>
            <ul class="build-list">
${items}
            </ul>${link}${examples}
          </div>`;
  }).join("\n");

  return `    <!-- ===== What we're building ===== -->
    <section class="section section-quiet" id="building">
      <div class="container">
        <div class="section-head">
          <h2>${esc(t.building.h2)}</h2>
          <p>${esc(t.building.sub)}</p>
        </div>
        <div class="build-grid">
${groups}
        </div>
      </div>
    </section>`;
}

/* ---- pages ---- */

function homePage(t) {
  return `<!DOCTYPE html>
<html lang="${attr(t.lang)}">
${head(t, { title: t.meta.title, description: t.meta.description, pagePath: t.base })}
<body>
  <!-- ===== Header / nav ===== -->
${header(t, true)}

  <main>
    <!-- ===== Hero ===== -->
    <section class="hero">
      <div class="container hero-inner">
        <p class="eyebrow">${esc(t.hero.eyebrow)}</p>
        <h1>${esc(t.hero.h1)}</h1>
        <p class="hero-sub">${esc(t.hero.sub)}</p>
        <div class="hero-actions">
          <a class="btn btn-primary" href="#contact">${esc(t.hero.ctaPrimary)}</a>
          <a class="btn btn-ghost" href="#projects">${esc(t.hero.ctaSecondary)}</a>
        </div>
      </div>
      <div class="hero-glow" aria-hidden="true"></div>
    </section>

${capabilities(t)}

${projects(t)}

${products(t)}

${model(t)}

${references(t)}

${building(t)}

${contactSection(t, " section-alt")}
  </main>

${footer(t, true)}

${scripts(t)}
</body>
</html>
`;
}

function productPage(t) {
  return `<!DOCTYPE html>
<html lang="${attr(t.lang)}">
${head(t, { title: t.meta.productTitle, description: t.meta.productDescription, pagePath: t.base + "product.html" })}
<body>
  <!-- ===== Header / nav (shared with home) ===== -->
${header(t, false)}

  <main>
    <!-- Product detail is rendered here from the locale product data by ?id= -->
    <div id="product-detail"></div>

${contactSection(t, "")}
  </main>

${footer(t, false)}

${scripts(t)}
</body>
</html>
`;
}

/* Product catalogue + the UI strings script.js needs, as one plain global file. */
function productData(t) {
  return `/* GENERATED by build.js from locales/${t.lang}.json — do not edit. */
window.PRODUCTS = ${JSON.stringify(t.products_data, null, 2)};
window.I18N = ${JSON.stringify({ lang: t.lang, base: t.base, ...t.ui }, null, 2)};
`;
}

/* ---- run ---- */

console.log("Building Industware site…");
for (const lang of LOCALES) {
  const t = load(lang);
  if (t.lang !== lang) throw new Error(`locales/${lang}.json declares lang "${t.lang}"`);
  const dir = t.base === "/" ? "" : t.base.replace(/^\/|\/$/g, "") + "/";
  console.log(`\n${t.label} (${t.lang}) -> ${dir || "site root"}`);
  write(`${dir}index.html`, homePage(t));
  write(`${dir}product.html`, productPage(t));
  write(`data/products.${lang}.js`, productData(t));
}
console.log("\nDone.");
