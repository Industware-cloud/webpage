/*
 * Industware product catalogue — the extension point for this site.
 *
 * To add a product, append one object to the PRODUCTS array below. Run
 * node generate.cjs afterwards. script.js renders one product block per entry and the
 * layout/design come from styles.css. See README.md → "Add a product".
 *
 * Each product gets BOTH a card on the home page (index.html) AND its own
 * detail page at <id>.html — automatically, from this one entry.
 *
 * Fields:
 *   id           unique slug (used in the URL: <id>.html)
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
module.exports = [
  {
    id: "industvera",
    title: "IndustVera MES | Operator guidance and production traceability",
    description: "Guide operators through production steps and capture measurements, defects and quality records for each part with IndustVera MES.",
    icon: "route",
    name: "IndustVera",
    subtitle: "Production execution",
    tagline: "Production execution for traceable manufacturing.",
    summary:
      "IndustVera digitalizes production execution: operator workflows, process steps, traceability, quality controls and shop-floor data capture. Engineers design a product's build procedure once — a sequence of steps such as weighing, torqueing, thickness and resistance checks, cooling cycles and certifications — and the system guides operators through it step-by-step on shop-floor terminals connected directly to the equipment. Scales, torque wrenches, gauges and cameras feed their readings in automatically, so every measurement is captured without paperwork, every defect is logged, and every finished part carries a complete, tamper-proof production record. Managers set up products, orders, stations, lines and tool calibration from a web console, and production and quality data is available for reporting and analysis. The result: less paper, fewer errors, full traceability, and a production line that documents itself.",
    tags: ["MES", "Production execution", "Workflows", "Traceability", "Quality", "Shop floor"],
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
    title: "IndustFlow | Industrial data integration and manufacturing KPIs",
    description: "Connect MES, ERP, databases, files and APIs in one manufacturing data model. Trace production KPIs to their source records with IndustFlow.",
    icon: "spark",
    logo: "assets/industflow-logo.svg",
    badge: "New",
    name: "IndustFlow",
    subtitle: "Manufacturing data & analytics platform",
    tagline: "Trusted operational data for manufacturing analytics and AI.",
    summary:
      "IndustFlow connects data from MES, ERP, databases, APIs and files and maps customer-specific information into a consistent manufacturing model. Deterministic KPIs and analytics create a trusted operational layer for teams and specialized AI agents. Every plant names things differently — lines, stations, orders, downtime reasons, defect codes — so IndustFlow's first job is mapping that vocabulary onto a known manufacturing model, once, and keeping it consistent as sources change. On top of that model it calculates KPIs the same way every time, so a number on a dashboard can be traced back to the records it came from. That trusted context is what makes the next layer possible: teams and AI agents can monitor deviations and investigate production problems. We are developing additional tools to identify missing evidence, suggest improvements and evaluate later production results.",
    tags: ["Data integration", "Manufacturing data model", "Deterministic KPIs", "Operational analytics"],
    tiers: [
      {
        icon: "refresh",
        name: "Connects to your data",
        text: "Reads from MES, ERP, databases, APIs, files and IndustVera — without disrupting what's already running on the floor.",
      },
      {
        icon: "grid",
        name: "Manufacturing data model",
        text: "Maps customer-specific names, codes and structures onto a consistent model of lines, stations, orders, downtime and quality.",
      },
      {
        icon: "gauge",
        name: "Deterministic analytics",
        text: "Calculates KPIs the same way every time, so every figure can be traced back to the records behind it.",
      },
    ],
    flow: [
      { title: "Connect", text: "IndustFlow reads from the production systems, databases and files you already run — no rip-and-replace." },
      { title: "Map", text: "Customer-specific information is mapped into a known manufacturing model, once, and kept consistent as sources change." },
      { title: "Calculate", text: "Deterministic KPIs and analytics are derived from that model — reproducible, and traceable to their source records." },
      { title: "Build on it", text: "The result is a trusted operational context for teams, reporting and the specialized agents we are developing." },
    ],
    capabilities: [
      { icon: "refresh", title: "Source connectivity", text: "Ingests from MES, ERP, relational databases, APIs, file drops and IndustVera, on a schedule or continuously." },
      { icon: "grid", title: "Manufacturing data model", text: "A known structure for lines, stations, orders, materials, downtime and quality that customer-specific data is mapped onto." },
      { icon: "route", title: "Mapping & normalization", text: "Reconciles the naming, codes and units each system uses so the same event means the same thing everywhere." },
      { icon: "gauge", title: "Deterministic KPIs", text: "OEE, availability, performance, quality and yield calculated by explicit rules — the same inputs always give the same number." },
      { icon: "clipboard", title: "Traceable figures", text: "Every KPI can be drilled back to the underlying records, so a disputed number can be checked rather than argued about." },
      { icon: "monitor", title: "Operational analytics", text: "Dashboards and analysis over lines, shifts, orders and periods, for the people who run production." },
      { icon: "shield", title: "Works with your stack", text: "Sits on top of the systems you already run — a data and analytics layer, not a replacement." },
      { icon: "shield", title: "MES data checks", text: "Flag rejected parts without a defect code, duplicate results and process steps left open for too long." },
      { icon: "route", title: "AI ticket investigations", text: "Start an investigation from a ticket. Review the figures behind the findings, compare earlier cases and ask follow-up questions." },
      { icon: "clipboard", title: "Daily and weekly reports", text: "Compare production figures with the previous period and review anomalies. AI summarizes the figures calculated by IndustFlow." },
      { icon: "spark", title: "Specialized agents (in development)", text: "We are developing agents that use the trusted context to monitor deviations, investigate problems, identify missing evidence and suggest improvements." },
      { icon: "check", title: "Improvement follow-up (in development)", text: "Designed to support evaluating whether a change actually improved later production results." },
    ],
    benefits: [
      "One consistent model — data from different systems finally describes the same plant.",
      "Numbers you can defend — deterministic KPIs, traceable back to the records behind them.",
      "Less manual reporting — analytics come from the model instead of hand-built spreadsheets.",
      "A foundation, not a silo — the same trusted context serves dashboards, reports and future agents.",
      "No disruption — layers onto your existing production data instead of replacing it.",
      "A path to applied AI — with trusted operational context in place, AI works on facts rather than guesses.",
    ],
    example: "Example from production",
    steps: [
      {icon:"gauge", name:"Locate the increase in scrap", text:"The late shift’s scrap rate has risen. Compare it with the previous period and rank stations and defect codes by the number of rejected parts."},
      {icon:"scale", name:"Compare measurements", text:"Choose a process step. Compare measurements for accepted and rejected parts and inspect the production history of individual parts."},
      {icon:"refresh", name:"Test a threshold", text:"Set a limit for the station or draft a check from a question or AI answer. Preview the tickets it would have raised over up to 28 production days and adjust the limit before saving."}
    ],
    contact: "Which deviation would you like to catch earlier?",
    pricing: "Pricing is available on request. Tell us which MES you use and describe an example from your plant. We will review the available data and the integration you need.",
    mockups: ["insights", "flowChat"],
  },
];
