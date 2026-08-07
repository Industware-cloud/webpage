/* ===================================================================
   Industware presentation site — behaviour + product rendering
   Renders one product block per entry in window.PRODUCTS (data/products.js).
   =================================================================== */

/* ---- Inline icon set (stroke-based, 24x24) ---- */
const ICONS = {
  factory: '<path d="M3 21h18M4 21V9l6 4V9l6 4V6l4 2v13" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  plug: '<path d="M9 2v6M15 2v6M7 8h10v3a5 5 0 0 1-10 0V8zM12 16v6" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  spark: '<path d="M12 3l1.8 4.7L18.5 9l-4.7 1.8L12 15l-1.8-4.2L5.5 9l4.7-1.3L12 3zM18 15l.9 2.2L21 18l-2.1.8L18 21l-.9-2.2L15 18l2.1-.8L18 15z" stroke-width="1.6" fill="none" stroke-linejoin="round"/>',
  monitor: '<rect x="3" y="4" width="18" height="12" rx="2" stroke-width="2" fill="none"/><path d="M8 20h8M12 16v4" stroke-width="2" stroke-linecap="round"/>',
  server: '<rect x="3" y="4" width="18" height="7" rx="2" stroke-width="2" fill="none"/><rect x="3" y="13" width="18" height="7" rx="2" stroke-width="2" fill="none"/><path d="M7 7.5h.01M7 16.5h.01" stroke-width="2" stroke-linecap="round"/>',
  tablet: '<rect x="5" y="2" width="14" height="20" rx="2.5" stroke-width="2" fill="none"/><path d="M11 18.5h2" stroke-width="2" stroke-linecap="round"/>',
  route: '<circle cx="6" cy="19" r="2.5" stroke-width="2" fill="none"/><circle cx="18" cy="5" r="2.5" stroke-width="2" fill="none"/><path d="M8.5 19H14a3 3 0 0 0 0-6h-4a3 3 0 0 1 0-6h5.5" stroke-width="2" fill="none" stroke-linecap="round"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.5" stroke-width="2" fill="none"/><rect x="14" y="3" width="7" height="7" rx="1.5" stroke-width="2" fill="none"/><rect x="3" y="14" width="7" height="7" rx="1.5" stroke-width="2" fill="none"/><rect x="14" y="14" width="7" height="7" rx="1.5" stroke-width="2" fill="none"/>',
  gauge: '<path d="M4 15a8 8 0 0 1 16 0" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M12 15l4-3" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="15" r="1.4" fill="currentColor" stroke="none"/>',
  clipboard: '<rect x="5" y="4" width="14" height="17" rx="2" stroke-width="2" fill="none"/><path d="M9 4V3h6v1M9 12h6M9 16h4" stroke-width="2" stroke-linecap="round"/>',
  shield: '<path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3z" stroke-width="2" fill="none" stroke-linejoin="round"/><path d="M9 12l2 2 4-4" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  refresh: '<path d="M4 12a8 8 0 0 1 14-5.3L20 8M20 4v4h-4M20 12a8 8 0 0 1-14 5.3L4 16M4 20v-4h4" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  globe: '<circle cx="12" cy="12" r="9" stroke-width="2" fill="none"/><path d="M3 12h18M12 3c2.5 2.5 2.5 15.5 0 18M12 3c-2.5 2.5-2.5 15.5 0 18" stroke-width="2" fill="none"/>',
  scale: '<path d="M12 3v4M6 7h12M8 7l-3 6a3 3 0 0 0 6 0L8 7zM16 7l3 6a3 3 0 0 1-6 0l3-6zM9 21h6" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  check: '<path d="M5 12l4 4 10-10" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  tick: '<path d="M4 12l5 5L20 6" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  graduation: '<path d="M12 4L2 9l10 5 8-4v6" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M6 12v4c0 1.1 2.7 2.5 6 2.5s6-1.4 6-2.5v-4" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  pin: '<path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11z" stroke-width="2" fill="none" stroke-linejoin="round"/><circle cx="12" cy="10" r="2.5" stroke-width="2" fill="none"/>',
  github: '<path d="M9 19c-4 1.5-4-2-6-2.5m12 4.5v-3.2c0-.9-.3-1.5-.7-1.8 2.6-.3 5.2-1.3 5.2-5.7 0-1.3-.5-2.3-1.2-3.1.1-.3.5-1.5-.1-3.1 0 0-1-.3-3.3 1.2a11.4 11.4 0 0 0-6 0C6.6 3.9 5.5 4.2 5.5 4.2c-.6 1.6-.2 2.8-.1 3.1-.8.8-1.2 1.8-1.2 3.1 0 4.4 2.6 5.4 5.2 5.7-.3.3-.6.8-.7 1.6-.6.3-2.2.8-3-1.4" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
};

function svg(key) {
  return `<svg viewBox="0 0 24 24" stroke="currentColor" fill="none" xmlns="http://www.w3.org/2000/svg">${ICONS[key] || ICONS.grid}</svg>`;
}
function esc(s) { return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }

/* ---- Localisation ----
   window.I18N is emitted per language by build.js (data/products.<lang>.js).
   Falls back to English so the renderers still work if it is missing. */
const I18N = Object.assign({
  base: '/',
  explore: 'Explore {name} \u2192',
  backToProducts: '\u2190 Products',
  notFoundTitle: 'Product not found',
  notFoundWithId: 'No product matches "{id}".',
  notFoundNoId: 'No product was specified.',
  notFoundHint: 'It may have moved or been renamed.',
  notFoundBack: '\u2190 Back to products',
  subheads: {},
  captions: {},
}, window.I18N || {});

/* Fill {placeholders} in a localised string. Values are HTML-escaped. */
function t(key, vars) {
  let out = I18N[key] || key;
  if (vars) for (const [k, v] of Object.entries(vars)) out = out.split('{' + k + '}').join(esc(v));
  return out;
}
const subhead = key => (I18N.subheads && I18N.subheads[key]) || key;

/* ---- Mockup renderers (anonymized, generic data only) ---- */
const MOCKUPS = {
  dashboard() {
    return frameBrowser("app.industware.cloud/production", `
      <div class="app">
        <aside class="app-side">
          <div class="app-logo"><span class="lm"></span> IndustVera</div>
          <ul class="app-nav">
            <li class="active">Dashboard</li><li>Products</li><li>Orders</li>
            <li>Stations</li><li>Quality</li><li>Tools</li>
          </ul>
        </aside>
        <div class="app-main">
          <div class="app-title">Production overview</div>
          <div class="kpis">
            <div class="kpi"><div class="kpi-label">Parts today</div><div class="kpi-value">1,284</div><div class="kpi-delta up">▲ 6.2% vs yesterday</div></div>
            <div class="kpi"><div class="kpi-label">First-pass yield</div><div class="kpi-value">98.1%</div><div class="kpi-delta up">▲ 0.4 pts</div></div>
            <div class="kpi"><div class="kpi-label">Open defects</div><div class="kpi-value">7</div><div class="kpi-delta down">▼ 3 vs last week</div></div>
          </div>
          <div class="chart">
            <div class="chart-title">Output by line — this week</div>
            <div class="bars">
              ${barCol('Line 1', 78, 'var(--series-1)', '312')}
              ${barCol('Line 2', 64, 'var(--series-1)', '256')}
              ${barCol('Line 3', 91, 'var(--series-1)', '364')}
              ${barCol('Line 4', 45, 'var(--series-1)', '180')}
              ${barCol('Line 5', 70, 'var(--series-1)', '280')}
            </div>
          </div>
        </div>
      </div>`);
  },

  stepEditor() {
    const rows = [
      ['scale', 'Weigh housing', 'Scaling'],
      ['gauge', 'Wall thickness', 'Thickness'],
      ['route', 'Torque bolts', 'Torque'],
      ['clipboard', 'Batch code', 'Manual input'],
      ['check', 'Final confirm', 'Confirm'],
    ].map((r, i) => `
      <div class="erow">
        <span class="grip">⋮⋮</span>
        <span class="estep">${svg(r[0])}</span>
        <span class="etitle">${i + 1}. ${esc(r[1])}</span>
        <span class="etype">${esc(r[2])}</span>
      </div>`).join('');
    return frameBrowser("app.industware.cloud/products/procedure", `
      <div class="app">
        <aside class="app-side">
          <div class="app-logo"><span class="lm"></span> IndustVera</div>
          <ul class="app-nav">
            <li>Dashboard</li><li class="active">Products</li><li>Orders</li>
            <li>Stations</li><li>Quality</li><li>Tools</li>
          </ul>
        </aside>
        <div class="app-main">
          <div class="app-title">Product A — build procedure</div>
          <div class="editor-rows">
            ${rows}
            <div class="editor-add">+ Add step</div>
          </div>
        </div>
      </div>`);
  },

  terminal() {
    const steps = [
      ['Scan product', 'done'], ['Weigh housing', 'active'],
      ['Wall thickness', ''], ['Torque bolts', ''], ['Final confirm', ''],
    ].map(s => `
      <div class="term-step ${s[1]}">
        ${s[1] === 'done' ? `<span class="tick">${svg('tick')}</span>` : '<span class="tick"></span>'}
        ${esc(s[0])}
      </div>`).join('');
    return frameTablet(`
      <div class="term-bar"><span>Station 04 · Operator on shift</span><span class="term-prod">Product A · #A-100482</span></div>
      <div class="term-body">
        <div class="term-steps">${steps}</div>
        <div class="term-main">
          <div class="term-steplabel">Step 2 of 5 · Scaling</div>
          <div class="term-h">Weigh the housing</div>
          <div class="term-reading">
            <div class="term-readval">842.6<span class="unit"> g</span></div>
            <div class="term-target">Target 840 ± 5 g</div>
            <div class="term-live"><span class="blip"></span> Live reading from the scale</div>
          </div>
          <div class="term-actions">
            <div class="term-btn ghost">Re-read</div>
            <div class="term-btn primary">Accept &amp; continue</div>
          </div>
        </div>
      </div>`);
  },

  aiAgent() {
    return `
      <div class="mockup">
        <div class="chat">
          <div class="chat-head">
            <span class="ci">${svg('spark')}</span>
            <div><h4>Ask IndustVera</h4><p>Analytics assistant</p></div>
          </div>
          <div class="chat-body">
            <div class="msg user">Show rejected products last week and the main reasons</div>
            <div class="msg bot">
              <div class="msg-sum">124 parts were rejected last week — most common reason: surface finish.</div>
              <table class="mini-table">
                <thead><tr><th>Reason</th><th>Count</th><th>Share</th></tr></thead>
                <tbody>
                  <tr><td>Surface finish</td><td>40</td><td>32%</td></tr>
                  <tr><td>Dimension</td><td>31</td><td>25%</td></tr>
                  <tr><td>Leak test</td><td>28</td><td>23%</td></tr>
                </tbody>
              </table>
              <div class="chips">
                <span class="chip">Break down by line</span>
                <span class="chip">Show for a specific order</span>
              </div>
            </div>
          </div>
        </div>
        <p class="mockup-cap">AI assistant — plain-language questions over live data</p>
      </div>`;
  },

  /* IndustFlow — analytics dashboard: OEE hero, loss breakdown, deviation feed */
  insights() {
    return frameBrowser("app.industflow.cloud/insights", `
      <div class="app">
        <aside class="app-side flow">
          <div class="app-logo"><span class="lm flow"></span> IndustFlow</div>
          <ul class="app-nav">
            <li class="active">Overview</li><li>Performance</li><li>Quality</li>
            <li>Downtime</li><li>Sources</li>
          </ul>
        </aside>
        <div class="app-main">
          <div class="app-title">Plant performance — this shift</div>
          <div class="flow-top">
            <div class="oee">
              <div class="oee-ring" style="--pct:82">
                <div class="oee-center"><span class="oee-val">82%</span><span class="oee-lbl">OEE</span></div>
              </div>
            </div>
            <div class="chart flow-loss">
              <div class="chart-title">Where output is being lost</div>
              <div class="bars">
                ${barCol('Changeover', 62, 'var(--series-3)', '5.1%')}
                ${barCol('Micro-stops', 88, 'var(--series-3)', '7.2%')}
                ${barCol('Speed', 40, 'var(--series-3)', '3.3%')}
                ${barCol('Quality', 30, 'var(--series-3)', '2.4%')}
              </div>
            </div>
          </div>
          <div class="insight-feed">
            <div class="insight sev-warn">
              <span class="ins-dot"></span>
              <div><strong>Line 3 losing 7.2% to micro-stops</strong>
                <span class="ins-cause">Concentrated in the two hours after each changeover</span></div>
              <span class="ins-tag">Deviation</span>
            </div>
            <div class="insight sev-pred">
              <span class="ins-dot"></span>
              <div><strong>Line 1 quality holds up 3× vs. last week</strong>
                <span class="ins-cause">Traced to 42 records on the night shift</span></div>
              <span class="ins-tag">Trend</span>
            </div>
          </div>
        </div>
      </div>`);
  },

  /* IndustFlow — analytics assistant answering from the trusted data model */
  flowChat() {
    return `
      <div class="mockup">
        <div class="chat">
          <div class="chat-head flow">
            <span class="ci">${svg('spark')}</span>
            <div><h4>Ask IndustFlow</h4><p>Analytics assistant</p></div>
          </div>
          <div class="chat-body">
            <div class="msg user">Why is Line 3 behind target today?</div>
            <div class="msg bot">
              <div class="msg-sum">Line 3 is 9% below target, almost entirely from micro-stops after changeovers.</div>
              <table class="mini-table">
                <thead><tr><th>Factor</th><th>Impact</th></tr></thead>
                <tbody>
                  <tr><td>Infeed jams (post-changeover)</td><td>−6.1%</td></tr>
                  <tr><td>Reduced run speed</td><td>−2.4%</td></tr>
                  <tr><td>Minor quality holds</td><td>−0.5%</td></tr>
                </tbody>
              </table>
              <div class="reco">
                <span class="reco-icon">${svg('check')}</span>
                <div><strong>Based on</strong>
                  <span>318 downtime records and 12 changeovers on Line 3 — open the underlying data.</span></div>
              </div>
            </div>
          </div>
        </div>
        <p class="mockup-cap">${esc(MOCKUP_CAPTIONS.flowChat || '')}</p>
      </div>`;
  },
};

const MOCKUP_CAPTIONS = I18N.captions || {};

function frameBrowser(url, inner) {
  return `<div class="browser">
    <div class="browser-bar"><span class="dot r"></span><span class="dot y"></span><span class="dot g"></span>
      <span class="browser-url">${esc(url)}</span></div>
    ${inner}
  </div>`;
}
function frameTablet(inner) {
  return `<div class="tablet"><div class="tablet-screen">${inner}</div></div>`;
}
function barCol(label, pct, color, val) {
  return `<div class="bar-col">
    <span class="bar-val">${esc(val)}</span>
    <span class="bar" style="height:${pct}%;background:${color}"></span>
    <span class="bar-label">${esc(label)}</span>
  </div>`;
}

/* ---- Render a full product block ---- */
function renderProduct(p) {
  const tags = (p.tags || []).map(t => `<span class="tag">${esc(t)}</span>`).join('');

  const tiers = (p.tiers || []).map(t => `
    <div class="tier">
      <div class="tier-icon">${svg(t.icon)}</div>
      <h4>${esc(t.name)}</h4>
      <p>${esc(t.text)}</p>
    </div>`).join('');

  const flow = (p.flow || []).map((f, i) => `
    <div class="flow-step">
      <span class="flow-badge">${i + 1}</span>
      <h5>${esc(f.title)}</h5>
      <p>${esc(f.text)}</p>
    </div>`).join('');

  const caps = (p.capabilities || []).map(c => `
    <div class="cap">
      <div class="cap-icon">${svg(c.icon)}</div>
      <h4>${esc(c.title)}</h4>
      <p>${esc(c.text)}</p>
    </div>`).join('');

  const mockups = (p.mockups || []).map(key => {
    const fn = MOCKUPS[key];
    if (!fn) return '';
    // Chat mockups render their own caption/wrapper; others get a standard wrapper.
    if (key === 'aiAgent' || key === 'flowChat') return fn();
    const cap = MOCKUP_CAPTIONS[key] || '';
    return `<div class="mockup">${fn()}${cap ? `<p class="mockup-cap">${esc(cap)}</p>` : ''}</div>`;
  }).join('');

  const benefits = (p.benefits || []).map(b => `
    <div class="benefit">
      <span class="check">${svg('check')}</span>
      <p>${esc(b)}</p>
    </div>`).join('');

  return `
    <article class="product" id="${esc(p.id)}">
      <header class="product-hero">
        <div class="container">
          <a class="back-link" href="${I18N.base}#products">${t('backToProducts')}</a>
          ${p.logo
            ? `<div class="hero-logo"><img src="${esc(p.logo)}" alt="${esc(p.name)}" /></div>`
            : `<h1 class="product-name">${esc(p.name)}</h1>`}
          ${p.subtitle ? `<div class="product-sub">${esc(p.subtitle)}</div>` : ''}
          ${p.tagline ? `<p class="product-tagline">${esc(p.tagline)}</p>` : ''}
          ${tags ? `<div class="tags">${tags}</div>` : ''}
        </div>
      </header>

      <div class="container product-body">
        ${p.summary ? `<p class="product-summary">${esc(p.summary)}</p>` : ''}

        ${tiers ? `<div class="subhead">${esc(subhead('howItWorks'))}</div><div class="tiers">${tiers}</div>` : ''}
        ${flow ? `<div class="flow">${flow}</div>` : ''}

        ${caps ? `<div class="subhead">${esc(subhead('capabilities'))}</div><div class="cap-grid">${caps}</div>` : ''}

        ${mockups ? `<div class="subhead">${esc(subhead('inside'))}</div><div class="mockups">${mockups}</div>` : ''}

        ${benefits ? `<div class="subhead">${esc(subhead('benefits'))}</div><div class="benefits">${benefits}</div>` : ''}
      </div>
    </article>`;
}

/* ---- Render a product CARD for the home-page grid ---- */
function renderCard(p) {
  const tags = (p.tags || []).slice(0, 4).map(t => `<span class="tag">${esc(t)}</span>`).join('');
  const head = p.logo
    ? `<div class="pc-logo"><img src="${esc(p.logo)}" alt="${esc(p.name)}" /></div>`
    : `<div class="pc-icon">${svg(p.icon || 'grid')}</div>
       <h3 class="pc-name">${esc(p.name)}</h3>`;
  return `
    <a class="product-card" href="${I18N.base}product.html?id=${encodeURIComponent(p.id)}">
      ${p.badge ? `<span class="pc-badge">${esc(p.badge)}</span>` : ''}
      ${head}
      ${p.subtitle ? `<div class="pc-sub">${esc(p.subtitle)}</div>` : ''}
      ${p.tagline ? `<p class="pc-tagline">${esc(p.tagline)}</p>` : ''}
      ${tags ? `<div class="tags">${tags}</div>` : ''}
      <span class="pc-more">${t('explore', { name: p.name })}</span>
    </a>`;
}

/* ---- "Product not found" fallback for a bad ?id= ---- */
function renderNotFound(id) {
  return `
    <section class="section">
      <div class="container" style="text-align:center;max-width:560px;">
        <div class="subhead" style="margin-top:0;">${esc(t('notFoundTitle'))}</div>
        <p class="product-summary" style="text-align:center;">
          ${id ? t('notFoundWithId', { id }) : esc(t('notFoundNoId'))}
          ${esc(t('notFoundHint'))}
        </p>
        <p style="margin-top:20px;"><a class="btn btn-primary" href="${I18N.base}#products">${esc(t('notFoundBack'))}</a></p>
      </div>
    </section>`;
}

function getParam(name) {
  return new URLSearchParams(window.location.search).get(name);
}

/* ---- Boot ---- */
document.addEventListener('DOMContentLoaded', () => {
  // Year in footer
  const y = document.getElementById('year');
  if (y) y.textContent = String(new Date().getFullYear());

  // Render any inline icon placeholders (value cards, reference cards, etc.)
  document.querySelectorAll('[data-icon]').forEach(el => {
    el.innerHTML = svg(el.getAttribute('data-icon'));
  });

  const products = Array.isArray(window.PRODUCTS) ? window.PRODUCTS : [];

  // Home page: render the grid of product cards
  const grid = document.getElementById('products-grid');
  if (grid) {
    grid.innerHTML = products.map(renderCard).join('');
  }

  // Product page: render the full detail for ?id=<slug>
  const detail = document.getElementById('product-detail');
  if (detail) {
    const id = getParam('id');
    const product = products.find(p => p.id === id) || (!id ? products[0] : null);
    if (product) {
      detail.innerHTML = renderProduct(product);
      document.title = `${product.name} — Industware`;
      const meta = document.querySelector('meta[name="description"]');
      if (meta && product.tagline) meta.setAttribute('content', product.tagline);
    } else {
      detail.innerHTML = renderNotFound(id);
    }
  }

  // Mobile nav toggle
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', () => {
      const open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      links.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }));
  }
});
