/*
 * Industware product catalogue — the extension point for this site.
 *
 * To add a product, append one object to the PRODUCTS array below. No other
 * file needs to change: script.js renders one product block per entry and the
 * layout/design come from styles.css. See README.md → "Add a product".
 *
 * Each product gets BOTH a card on the home page (index.html) AND its own
 * detail page at product.html?id=<id> — automatically, from this one entry.
 *
 * Fields:
 *   id           unique slug (used in the URL: product.html?id=<id>)
 *   icon         icon key (see ICONS in script.js) shown on the home-page card
 *                when no `logo` is set
 *   logo         optional path to a product logo (SVG/PNG); shown on the card
 *                and detail-page hero in place of the icon+name
 *   badge        optional short label (e.g. "New") shown on the card
 *   name         product name (headline)
 *   subtitle     short descriptor under the name
 *   tagline      one punchy line (also used as the card blurb)
 *   summary      the "what it does" paragraph (plain text)
 *   tags         chips shown under the tagline (tech / category)
 *   tiers        the "how it works" architecture columns
 *   flow         ordered steps of the core workflow
 *   capabilities cards in the capability grid  ({ icon, title, text })
 *   benefits     bullet list of outcomes
 *   mockups      which UI mockups to render, in order. Supported keys:
 *                "dashboard" | "stepEditor" | "terminal" | "aiAgent"
 *                | "insights" | "flowChat"
 *                (add a new renderer in script.js to introduce a new key)
 *
 * Icons are inline-SVG keys resolved in script.js (ICONS map). Use any existing
 * key, or add a new path there.
 */
window.PRODUCTS = [
  {
    id: "industvera",
    icon: "route",
    name: "IndustVera",
    subtitle: "Digital Production Platform",
    tagline: "From paper travelers to a connected, self-documenting production line.",
    summary:
      "IndustVera is an end-to-end Digital Production Platform that turns a factory floor into a fully digital, quality-proven operation. Engineers design a product's build procedure once — a sequence of steps such as weighing, torqueing, thickness and resistance checks, cooling cycles and certifications — and the platform guides operators through it step-by-step on shop-floor touchscreen terminals connected directly to the machines. Scales, torque wrenches, gauges and cameras feed their readings in automatically, so every measurement is captured without paperwork, every defect is logged, and every finished part carries a complete, tamper-proof production record. Managers set up products, orders, stations, lines and tool calibration from a web console, while a built-in assistant answers everyday questions about production and quality — in plain language, in any language — with instant charts and drill-downs. The result: less paper, fewer errors, full traceability, and a production line that documents itself.",
    tags: ["Guided production", "Connected machines", "Quality & traceability", "Live analytics"],
    tiers: [
      {
        icon: "monitor",
        name: "Management Web UI",
        text: "Where engineers and quality teams design procedures, and managers run day-to-day production.",
      },
      {
        icon: "server",
        name: "Central platform",
        text: "The hub that holds every product, order and result, and keeps the machines and screens talking to each other in real time.",
      },
      {
        icon: "tablet",
        name: "Shop-floor Terminal",
        text: "A rugged touchscreen HMI that guides operators step-by-step and reads the machines beside them.",
      },
    ],
    flow: [
      { title: "Define", text: "An engineer designs a product's build procedure — its groups and steps — once, in the web console." },
      { title: "Execute", text: "An operator scans the product at a terminal and is guided through each step in order." },
      { title: "Measure", text: "Connected scales, wrenches and gauges send their readings straight in; every value is captured automatically." },
      { title: "Prove", text: "Defects and certificates are logged as they happen, so each finished part carries a full, tamper-proof record." },
    ],
    capabilities: [
      { icon: "route", title: "Procedure & step engineering", text: "Compose products from reusable step types — weighing, torque, thickness, resistance, cooling, checks and confirmations." },
      { icon: "plug", title: "Connected machines", text: "Scales, torque wrenches, gauges and cameras feed their readings in automatically — no reading dials or typing numbers." },
      { icon: "grid", title: "Stations, lines & shifts", text: "Model the physical floor: stations, station types, production lines and work shifts, each with its own recipes." },
      { icon: "gauge", title: "Tool & gauge calibration", text: "Track tool types, calibration schedules and internal tests; block out-of-tolerance tools automatically." },
      { icon: "clipboard", title: "Orders & materials", text: "Manage production orders and materials, and follow every part created against them through the line." },
      { icon: "shield", title: "Quality management", text: "Log defects against codes, run QA/inspection controls and attach certificates to finished production." },
      { icon: "refresh", title: "Connects to your systems", text: "Keeps orders and products in step with the business systems you already use, so the shop floor and back office stay aligned." },
      { icon: "spark", title: "Ask-anything assistant", text: "Ask everyday questions about production and quality in plain language — in any language — and get instant answers, charts and drill-downs." },
      { icon: "globe", title: "Any language, fully audited", text: "Works in your team's language, with a complete history of who did what and reusable saved views across every screen." },
    ],
    benefits: [
      "Paperless, guided execution — operators are led step-by-step, so nothing is skipped or done out of order.",
      "Automatic, tamper-proof capture — measurements come straight from the devices, not a clipboard.",
      "Full traceability — every finished part carries a complete record of how it was made.",
      "Built-in quality proof — defects and certificates are recorded as production happens.",
      "Instant analytics — plain-language answers about production and quality, no report-building.",
      "Reusable template — the platform deploys for new manufacturers without a rewrite.",
    ],
    mockups: ["dashboard", "stepEditor", "terminal", "aiAgent"],
  },

  {
    id: "industflow",
    icon: "spark",
    logo: "assets/industflow-logo.svg",
    badge: "New",
    name: "IndustFlow",
    subtitle: "Manufacturing Intelligence Platform",
    tagline: "Turn your production data into the next best action.",
    summary:
      "IndustFlow is an AI-powered industrial intelligence platform that transforms production and MES data into actionable insights. Working alongside IndustVera, it helps manufacturers detect performance losses, identify the root causes behind them, predict issues before they stop the line, and recommend the next best action — so production teams can improve output, quality and efficiency faster. It watches every line, order and shift in the background, surfaces what actually matters, explains why it's happening in plain language, and tells you what to do about it.",
    tags: ["AI insights", "Root-cause analysis", "Predictive alerts", "Next best action"],
    tiers: [
      {
        icon: "refresh",
        name: "Connects to your data",
        text: "Plugs into your production and MES data — including IndustVera — without disrupting what's already running on the floor.",
      },
      {
        icon: "spark",
        name: "AI intelligence engine",
        text: "Continuously analyses output, quality and downtime to find losses, root causes and early warning signs a person would miss.",
      },
      {
        icon: "monitor",
        name: "Insights & actions",
        text: "Delivers clear insights, predictions and recommended actions to the people who can act on them — on any screen.",
      },
    ],
    flow: [
      { title: "Connect", text: "IndustFlow taps into your existing production and MES data — no rip-and-replace." },
      { title: "Detect", text: "It spots performance losses, quality drift and downtime patterns as they emerge." },
      { title: "Explain", text: "It traces each issue back to its most likely root cause, in plain language." },
      { title: "Act", text: "It predicts what's coming and recommends the next best action to keep output and quality on track." },
    ],
    capabilities: [
      { icon: "gauge", title: "Performance-loss detection", text: "Continuously measures output against potential and flags where — and how much — you're losing throughput." },
      { icon: "route", title: "Root-cause analysis", text: "Connects the dots across lines, shifts and steps to point at the most likely cause of a problem, not just the symptom." },
      { icon: "spark", title: "Predictive alerts", text: "Learns your line's normal behaviour and warns you before a developing issue becomes downtime or scrap." },
      { icon: "check", title: "Next-best-action recommendations", text: "Turns each insight into a concrete, prioritised action the team can take right now." },
      { icon: "grid", title: "Quality & yield insights", text: "Surfaces the drivers behind defects and yield loss so improvement effort goes where it pays off." },
      { icon: "clipboard", title: "OEE & KPI tracking", text: "Tracks availability, performance and quality over time, with drill-downs from plant to machine." },
      { icon: "monitor", title: "Live dashboards", text: "Role-based views for operators, engineers and managers — everyone sees what matters to them." },
      { icon: "spark", title: "Ask-anything assistant", text: "Ask about any line, order or period in plain language and get an answer with the evidence behind it." },
      { icon: "shield", title: "Works with your stack", text: "Complements IndustVera and sits on top of the systems you already run — an intelligence layer, not a replacement." },
    ],
    benefits: [
      "See hidden losses — throughput and quality gaps you couldn't spot manually become visible.",
      "Find causes faster — less time hunting for why, more time fixing it.",
      "Fewer surprises — predictive alerts catch issues before they stop the line.",
      "Clear next steps — every insight comes with a recommended action, not just a number.",
      "Better decisions for everyone — from operators to plant managers, on any screen.",
      "No disruption — layers onto your existing production data instead of replacing it.",
    ],
    mockups: ["insights", "flowChat"],
  },
];
