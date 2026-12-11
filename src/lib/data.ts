export interface ServiceItem {
  id: string;
  slug: string;
  num: string;
  name: string;
  shortDesc: string;
  price: number;
  priceLabel: string;
  timeline: string;
  shortDelivery: string;
  minWeeks: number;
  maxWeeks: number;
  tagline: string;
  heroTitle: string;
  heroDesc: string;
  idealFor: string[];
  included: string[];
  whatYouGet: string[];
  howIBuild: string[];
  faq: { q: string; a: string }[];
}

export interface ProjectItem {
  num: string;
  slug: string;
  title: string;
  subtitle: string;
  year: string;
  isConcept?: boolean;
  types: string[];
  industry: string;
  industrySlug: string;
  clientLabel: string;
  clientName: string;
  made: string;
  readyIn?: string;
  shippedLine: string;
  brief: string;
  direction: string;
  outcome: string;
  palette: [string, string, string];
  accentBg: string;
  headline: string;
  subheadline: string;
  badgeText: string;
  uiTheme: "light" | "dark";
  metrics: { label: string; value: string }[];
}

export interface IndustryItem {
  num: string;
  slug: string;
  name: string;
  count: number;
  summary: string;
  problems: string[];
  featuredSlug: string;
  projectSlugs: string[];
}

export interface BrandBoardItem {
  id: string;
  name: string;
  slug: string;
  swatches: [string, string, string];
  brandDesc: string;
  websiteDesc: string;
  tagline: string;
  fontName: string;
  conceptNotes: [string, string, string];
  uiTheme: "light" | "dark";
  websiteHeadline: string;
  websiteSub: string;
}

export interface ProcessStep {
  step: number;
  code: string;
  label: string;
  title: string;
  stamp: string;
  description: string;
  deliverable: string;
}

export interface ReviewItem {
  num: string;
  quote: string;
  name: string;
  role: string;
  initials: string;
  avatarBg: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  date: string;
  excerpt: string;
  whyNow: string;
  accent: string;
  sections: {
    id: string;
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
  table?: {
    headers: string[];
    rows: string[][];
  };
}

export const SITE = {
  firstName: "Tunde",
  lastName: "Adekunle",
  fullName: "Tunde Adekunle",
  signature: "Tunde A.",
  email: "hello@tundeadekunle.com",
  hardwareCode: "TA-26",
  badgeId: "TA-0001",
  location: "Lagos, Nigeria",
  locationShort: "Lagos, NG · GMT+1",
  role: "Creative developer",
  roleSub: "AI ENGINEER · PRODUCT BUILDER",
  calendlyUrl: "/contact",
  socials: [
    { label: "X / Twitter", short: "X", href: "https://x.com" },
    { label: "LinkedIn", short: "LinkedIn", href: "https://linkedin.com" },
    { label: "Contra", short: "Contra", href: "https://contra.com" },
    { label: "Upwork", short: "Upwork", href: "https://upwork.com" },
  ],
};

export const MARQUEE_ITEMS = [
  "Web design",
  "Next.js development",
  "Framer development",
  "Webflow development",
  "Web apps & SaaS",
  "Landing pages",
  "Ecommerce & Shopify",
  "Brand identity",
  "AI & Automation",
  "White-label agency builds",
];

export const SERVICES: ServiceItem[] = [
  {
    id: "landing-pages",
    slug: "landing-pages",
    num: "01",
    name: "Landing Pages",
    shortDesc: "One page built to convert visitors into leads or sign-ups.",
    price: 1200,
    priceLabel: "from $1,200",
    timeline: "1 TO 2 WEEKS",
    shortDelivery: "1 to 2 wks",
    minWeeks: 1,
    maxWeeks: 2,
    tagline: "One page. One goal. Built to convert.",
    heroTitle: "Landing Page Design & Development",
    heroDesc:
      "High-converting launch, campaign and product pages with sharp messaging, motion that guides the eye, and analytics wired in from day one.",
    idealFor: ["Product launches and waitlists", "Paid ad campaigns", "Events and pre-orders"],
    included: [
      "Conversion-focused copy structure",
      "Custom design and motion",
      "A/B-ready sections",
      "Analytics and pixel setup",
      "SEO and social previews",
    ],
    whatYouGet: [
      "A landing page with one clear job: turning cold clicks into booked calls, sign-ups, or pre-orders.",
      "Every section is sequenced around objection handling — clear hero positioning, live product proof, social validation, pricing clarity, and frictionless CTAs.",
      "Built in Next.js or Framer for sub-second loads, crisp mobile ergonomics, and effortless editing after launch.",
    ],
    howIBuild: [
      "Day 1–2: Offer teardown, wireframe structure, and copy polish.",
      "Day 3–6: Full visual direction and interactive prototype in Figma.",
      "Day 7–10: Responsive build, micro-interactions, analytics, SEO metadata, and launch handover.",
    ],
    faq: [
      {
        q: "Can you write or tighten my landing page copy?",
        a: "Yes. I help structure your headline, value props, proof blocks, and CTAs so every scroll step moves visitors toward action.",
      },
      {
        q: "Will I be able to run A/B tests or update text myself?",
        a: "Absolutely. Whether built in Next.js with a clean CMS or in Framer, you get a short handover video showing how to swap copy, sections, and assets.",
      },
      {
        q: "How fast can we launch?",
        a: "Most single landing pages ship in 7 to 14 days from kickoff call to live domain.",
      },
    ],
  },
  {
    id: "multipage-websites",
    slug: "multipage-websites",
    num: "02",
    name: "Multipage Websites",
    shortDesc: "Complete company sites designed for clarity, SEO and scale.",
    price: 2500,
    priceLabel: "from $2,500",
    timeline: "3 TO 6 WEEKS",
    shortDelivery: "3 to 6 wks",
    minWeeks: 3,
    maxWeeks: 6,
    tagline: "Your digital flagship, engineered to win trust.",
    heroTitle: "Multipage Website Design & Build",
    heroDesc:
      "Full marketing sites with reusable component systems, fast CMS collections, technical SEO, and bespoke interactions that make your brand unmistakable.",
    idealFor: ["Funded startups & SaaS", "Service businesses & studios", "Growing B2B companies"],
    included: [
      "Sitemap & information architecture",
      "Custom UI design system in Figma",
      "Next.js / Framer / Webflow build",
      "CMS collections + handover video",
      "Technical SEO & Core Web Vitals",
    ],
    whatYouGet: [
      "A cohesive multi-page site (Home, About, Services, Work/Case Studies, Blog, Contact, and custom landing routes) designed as one unified system.",
      "Every page shares a strict typography, spacing, and component architecture so your team can scale to 50+ pages without design drift.",
      "Includes complete technical SEO setup: semantic headings, structured data, sitemap, Open Graph cards, and sub-second page speed.",
    ],
    howIBuild: [
      "Week 1: Strategy, sitemap, content mapping, and low-fidelity wireframes.",
      "Week 2–3: Full visual system and key templates in Figma with async Loom reviews.",
      "Week 4–5: Production build, CMS wiring, motion polish, QA across desktop and mobile, and launch.",
    ],
    faq: [
      {
        q: "How many pages are included?",
        a: "Typical builds cover 5 to 12 core templates plus unlimited CMS-driven pages like case studies, blog posts, or service pages.",
      },
      {
        q: "Do you build in Next.js or Framer?",
        a: "Both. I recommend Framer or Webflow when marketing teams want visual drag-and-drop editing, and Next.js when you need custom app logic, APIs, or maximum performance.",
      },
      {
        q: "What happens after launch?",
        a: "Every project includes 30 days of free post-launch support for bug fixes, small tweaks, and team questions.",
      },
    ],
  },
  {
    id: "no-code-builds",
    slug: "no-code-builds",
    num: "03",
    name: "No-code Builds",
    shortDesc: "Pixel-accurate Framer & Webflow builds from your Figma files.",
    price: 1500,
    priceLabel: "from $1,500",
    timeline: "1 TO 3 WEEKS",
    shortDelivery: "1 to 3 wks",
    minWeeks: 1,
    maxWeeks: 3,
    tagline: "Your Figma, shipped live with zero compromise.",
    heroTitle: "Framer & Webflow Development",
    heroDesc:
      "Have approved designs ready to go? I translate your Figma into a smooth, responsive, CMS-powered Framer or Webflow site with clean structure and motion.",
    idealFor: ["Design studios & agencies", "Founders with Figma ready", "Rapid rebrands"],
    included: [
      "1:1 Figma-to-Framer / Webflow build",
      "Responsive tablet & mobile polish",
      "Custom motion & scroll effects",
      "Clean CMS & component structure",
      "30-day post-launch support",
    ],
    whatYouGet: [
      "Clean, maintainable builds that follow proper naming conventions, variables, and reusable components.",
      "Smooth interactions, custom code overrides when native tools hit a ceiling, and crisp breakpoint responsiveness.",
      "Fast turnaround with live staging links at every milestone.",
    ],
    howIBuild: [
      "Day 1: Figma audit, component inventory, and fixed quote.",
      "Days 2–8: Core pages, CMS collections, and responsive layouts.",
      "Days 9–14: Motion choreography, SEO tags, QA, and domain handoff.",
    ],
    faq: [
      {
        q: "Do you work white-label for agencies?",
        a: "Yes — see the Partners page. I can build directly inside your workspace with zero credits in the build.",
      },
      {
        q: "Can you add custom React/code components inside Framer?",
        a: "Yes. Because I'm a full-stack engineer as well as a designer, I write custom React overrides and code components whenever a design needs bespoke behavior.",
      },
    ],
  },
  {
    id: "ecommerce",
    slug: "ecommerce",
    num: "04",
    name: "Ecommerce",
    shortDesc: "Stores that make buying feel effortless.",
    price: 3000,
    priceLabel: "from $3,000",
    timeline: "3 TO 8 WEEKS",
    shortDelivery: "3 to 8 wks",
    minWeeks: 3,
    maxWeeks: 8,
    tagline: "Storefronts built for higher AOV and faster checkout.",
    heroTitle: "Ecommerce Store Design & Development",
    heroDesc:
      "Custom Shopify and headless Next.js storefronts crafted for fashion, beauty, consumer goods, and digital brands that want to look flagship and convert cleanly.",
    idealFor: ["DTC fashion & beauty labels", "Consumer hardware brands", "Digital product shops"],
    included: [
      "Custom storefront UX & PDP layout",
      "Shopify or headless Next.js build",
      "Slide-out cart & upsell flows",
      "Payment, shipping & email setup",
      "Speed & mobile checkout optimization",
    ],
    whatYouGet: [
      "Bespoke product detail pages that answer buyer questions, showcase rich media, and reduce checkout friction.",
      "Seamless payment gateways (Stripe, Paystack, Flutterwave, Shopify Payments) and automated order notifications.",
      "Mobile-first shopping experience designed for thumbs, not just desktop monitors.",
    ],
    howIBuild: [
      "Week 1–2: Merchandising structure, collection architecture, and Figma storefront design.",
      "Week 3–5: Theme or headless Next.js engineering, cart drawer, and payment integrations.",
      "Week 6: End-to-end test orders, speed audit, and store launch.",
    ],
    faq: [
      {
        q: "Can you integrate local and international payments?",
        a: "Yes — Stripe, Paystack, Flutterwave, PayPal, and Apple Pay depending on where your customers shop.",
      },
      {
        q: "Will I be able to manage inventory and add products myself?",
        a: "Yes. You'll manage products, orders, and discount codes from an intuitive dashboard with a recorded training walkthrough.",
      },
    ],
  },
  {
    id: "branding",
    slug: "branding",
    num: "05",
    name: "Branding & Identity",
    shortDesc: "A brand people remember and trust.",
    price: 800,
    priceLabel: "from $800",
    timeline: "2 TO 4 WEEKS",
    shortDelivery: "2 to 4 wks",
    minWeeks: 2,
    maxWeeks: 4,
    tagline: "Distinctive identity systems built for digital products.",
    heroTitle: "Brand Identity & Visual Systems",
    heroDesc:
      "Logo marks, typography systems, color palettes, social kits, and practical brand guidelines crafted to scale cleanly across web, mobile apps, and pitch decks.",
    idealFor: ["Early-stage startups", "Rebrands before a launch", "Founders pairing Brand + Website"],
    included: [
      "Logo mark, wordmark & app icon",
      "Color palette & typography system",
      "Brand guidelines PDF & Figma kit",
      "Social media & Open Graph templates",
      "Real-world mockup showcase",
    ],
    whatYouGet: [
      "A sharp, memorable visual identity designed by the same person building your website — so brand and UI never feel disconnected.",
      "All vector source files (SVG, EPS, PNG), monochrome lockups, favicons, and social banners ready to deploy.",
    ],
    howIBuild: [
      "Week 1: Brand positioning, visual direction boards, and logo exploration.",
      "Week 2: Refined mark, typography/color system, and real UI/product mockups.",
      "Week 3: Final brand kit, Figma tokens, and guidelines delivery.",
    ],
    faq: [
      {
        q: "Should I do branding and website together?",
        a: "Doing them together is faster and more cohesive — the identity is tested immediately against real headlines, buttons, and product screens.",
      },
    ],
  },
  {
    id: "web-apps",
    slug: "web-apps",
    num: "06",
    name: "Web Apps",
    shortDesc: "Product-grade apps your users actually enjoy.",
    price: 3500,
    priceLabel: "from $3,500",
    timeline: "4 TO 10 WEEKS",
    shortDelivery: "4 to 10 wks",
    minWeeks: 4,
    maxWeeks: 10,
    tagline: "From idea to shipped SaaS MVP.",
    heroTitle: "Full-Stack Web Apps & SaaS MVPs",
    heroDesc:
      "End-to-end design and engineering for Next.js & React web applications — authentication, databases, billing, dashboards, and crisp UI that feels like a seasoned product team built it.",
    idealFor: ["Startup MVPs", "Client portals & dashboards", "Internal operational tools"],
    included: [
      "Product UX & interactive flows",
      "Next.js + TypeScript frontend & API",
      "Auth, database & Stripe billing",
      "Responsive dashboard UI",
      "Deployment & 30-day support",
    ],
    whatYouGet: [
      "A production-ready web application built with clean TypeScript, Next.js App Router, modern database architecture, and thoughtful UI polish.",
      "Weekly working demos so you can click through real software instead of waiting months for a big reveal.",
    ],
    howIBuild: [
      "Week 1–2: Core user flows, data model, and Figma product screens.",
      "Week 3–7: Full-stack implementation in weekly sprints with live staging URLs.",
      "Week 8: QA, edge-case hardening, deployment, and codebase handover.",
    ],
    faq: [
      {
        q: "Do I own 100% of the code?",
        a: "Yes. Everything is committed to your GitHub repository with clean documentation and zero lock-in.",
      },
    ],
  },
  {
    id: "ai-automation",
    slug: "ai-automation",
    num: "07",
    name: "AI & Automation",
    shortDesc: "Systems that do the busywork for you.",
    price: 1000,
    priceLabel: "from $1,000",
    timeline: "1 TO 4 WEEKS",
    shortDelivery: "1 to 4 wks",
    minWeeks: 1,
    maxWeeks: 4,
    tagline: "Smart workflows and AI assistants wired into your stack.",
    heroTitle: "AI Agents & Workflow Automation",
    heroDesc:
      "Custom AI chat assistants, automated lead qualification, CRM syncs, and internal ops pipelines that save your team hours every week.",
    idealFor: ["Lead routing & qualification", "Customer support AI assistants", "Ops & reporting workflows"],
    included: [
      "Workflow audit & architecture",
      "LLM / AI agent integration",
      "CRM, Slack, Email & webhook sync",
      "Guardrails & monitoring logs",
      "Team walkthrough & docs",
    ],
    whatYouGet: [
      "Practical, reliable automations built around real business bottlenecks — not fragile demos.",
      "Clear error handling, human-in-the-loop approvals where needed, and full documentation.",
    ],
    howIBuild: [
      "Week 1: Process mapping, API verification, and prototype workflow.",
      "Week 2–3: Production build, prompt/eval tuning, and live testing with real data.",
    ],
    faq: [
      {
        q: "What tools do you integrate with?",
        a: "OpenAI, Gemini, Anthropic, Slack, HubSpot, Notion, Airtable, Stripe, Gmail, Make, n8n, and custom Next.js API routes.",
      },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    num: "01",
    slug: "kora-health",
    title: "Kora Health",
    subtitle: "Multi-specialty digital clinic & patient portal",
    year: "2026",
    isConcept: true,
    types: ["Web App", "Multipage Website", "SaaS"],
    industry: "Health & wellness",
    industrySlug: "health-wellness",
    clientLabel: "Brand",
    clientName: "Kora Health",
    made: "Product design & Next.js app",
    readyIn: "6 weeks",
    shippedLine: "Eight specialties, one chart that follows every patient.",
    brief: "Modern clinics often force patients through clunky PDFs and five separate booking portals. Kora Health needed a calm, trustworthy platform where patients can pick symptoms, compare clinicians, and book in under 60 seconds.",
    direction: "Clean medical clarity paired with warm human photography, structured symptom navigation, and an interactive appointment drawer.",
    outcome: "Unified marketing site and patient intake flow with instant triage routing and 98/100 Lighthouse performance.",
    palette: ["#1e40af", "#dbeafe", "#0f172a"],
    accentBg: "#1e3a8a",
    headline: "Eight specialties, one chart that follows you.",
    subheadline: "Book same-day visits, share labs securely, and message your care team in one place.",
    badgeText: "PATIENT PORTAL",
    uiTheme: "light",
    metrics: [
      { label: "Booking flow", value: "48 sec" },
      { label: "Lighthouse", value: "99 / 100" },
      { label: "Templates", value: "14 pages" },
    ],
  },
  {
    num: "02",
    slug: "leadpilot",
    title: "Leadpilot",
    subtitle: "AI sales assistant SaaS website & brand identity",
    year: "2026",
    isConcept: true,
    types: ["SaaS", "Branding", "Landing Page"],
    industry: "SaaS & startups",
    industrySlug: "saas-startups",
    clientLabel: "Brand",
    clientName: "Leadpilot",
    made: "Brand identity, design & development",
    readyIn: "4 weeks",
    shippedLine: "A SaaS site that walks a lead through the product before you sign up.",
    brief: "AI sales tools all look like dark neon templates. Leadpilot needed a bright, credible brand and interactive marketing site that demonstrates how leads are researched and qualified right in the hero.",
    direction: "Forward-motion paper-plane arrow mark, crisp growth green on deep forest navy, and live interactive pipeline cards.",
    outcome: "Complete brand system + interactive product showcase engineered in Next.js with instant ROI calculator.",
    palette: ["#16a34a", "#052e16", "#dcfce7"],
    accentBg: "#14532d",
    headline: "More qualified leads, less manual work.",
    subheadline: "Leadpilot researches every new inbound lead across 40+ sources and writes the first reply automatically.",
    badgeText: "NEW · 40+ SOURCES",
    uiTheme: "light",
    metrics: [
      { label: "Demo clicks", value: "+42%" },
      { label: "Page load", value: "0.7s" },
      { label: "Brand kit", value: "Full system" },
    ],
  },
  {
    num: "03",
    slug: "montra-payments",
    title: "Montra Payments",
    subtitle: "Cross-border African & global treasury platform",
    year: "2026",
    isConcept: true,
    types: ["SaaS", "Branding", "Multipage Website"],
    industry: "Fintech",
    industrySlug: "fintech",
    clientLabel: "Brand",
    clientName: "Montra Payments",
    made: "Brand identity, design & development",
    readyIn: "5 weeks",
    shippedLine: "A fintech concept that makes cross-border payments feel instant and clear.",
    brief: "B2B treasury founders need immediate confidence on FX rates, settlement speed, and compliance before opening an account.",
    direction: "Deep obsidian canvas accented with luminous teal liquidity visuals, live FX fee breakdowns, and structured API documentation previews.",
    outcome: "Full identity system, interactive multi-currency fee estimator, and high-trust enterprise landing architecture.",
    palette: ["#14b8a6", "#042f2e", "#ccfbf1"],
    accentBg: "#0f766e",
    headline: "Pay across Africa and the world in seconds, not days.",
    subheadline: "Multi-currency business accounts, instant payouts, and transparent FX rates built for scaling teams.",
    badgeText: "GLOBAL TREASURY",
    uiTheme: "dark",
    metrics: [
      { label: "Currencies", value: "38 supported" },
      { label: "Settlement", value: "< 12 sec" },
      { label: "Uptime", value: "99.98%" },
    ],
  },
  {
    num: "04",
    slug: "gild-beauty-bar",
    title: "Gild Beauty Bar",
    subtitle: "Editorial beauty lounge & online booking experience",
    year: "2025",
    types: ["Multipage Website", "No-code Build"],
    industry: "Fashion & beauty",
    industrySlug: "fashion-beauty",
    clientLabel: "Client",
    clientName: "Gild Beauty Bar",
    made: "Design & Development",
    readyIn: "3 weeks",
    shippedLine: "A refined, warm website that turns visitors into bookings.",
    brief: "Gild Beauty Bar wanted their digital presence to feel as serene and premium as stepping into their physical studio, while making service pricing and booking dead simple on mobile.",
    direction: "Sun-warmed amber tones, crisp editorial serif accents, transparent treatment menus, and one-tap mobile appointment scheduling.",
    outcome: "Increased online bookings by 3x in the first 60 days while cutting front-desk phone inquiries in half.",
    palette: ["#d97706", "#78350f", "#fef3c7"],
    accentBg: "#b45309",
    headline: "Skin, brows & ritual, elevated.",
    subheadline: "Tailored facials and restorative beauty treatments in a calm studio built for unhurried care.",
    badgeText: "TREATMENTS",
    uiTheme: "light",
    metrics: [
      { label: "Online bookings", value: "3.1×" },
      { label: "Mobile share", value: "84%" },
      { label: "Turnaround", value: "3 weeks" },
    ],
  },
  {
    num: "05",
    slug: "loop-ai",
    title: "Loop",
    subtitle: "AI meeting teammate that ships the follow-through",
    year: "2026",
    isConcept: true,
    types: ["SaaS", "Branding", "Web App"],
    industry: "SaaS & startups",
    industrySlug: "saas-startups",
    clientLabel: "Brand",
    clientName: "Loop",
    made: "Brand identity, design & development",
    readyIn: "4 weeks",
    shippedLine: "An AI product site that shows the follow-through, not just the notes.",
    brief: "Everyone has a meeting recorder. Loop differentiates by turning meeting decisions directly into Linear tickets, Slack updates, and client emails.",
    direction: "Cobalt blue system, crisp white cards with interactive workflow tiles, and playful micro-motion demonstrating auto-sync.",
    outcome: "High-clarity product narrative paired with a complete visual brand kit and live web workspace UI.",
    palette: ["#2563eb", "#1e3a8a", "#eff6ff"],
    accentBg: "#1d4ed8",
    headline: "Meet Loop, your meeting teammate.",
    subheadline: "Turns every standup and client call into assigned tasks, summaries, and sent follow-ups.",
    badgeText: "AI TEAMMATE",
    uiTheme: "light",
    metrics: [
      { label: "Hours saved", value: "6.5 / wk" },
      { label: "Integrations", value: "18 tools" },
      { label: "Sign-up lift", value: "+38%" },
    ],
  },
  {
    num: "06",
    slug: "pixelworx-studio",
    title: "Pixelworx Studio",
    subtitle: "Cinematic video & motion production house",
    year: "2024",
    types: ["Multipage Website", "Portfolio", "No-code Build"],
    industry: "Creative studios",
    industrySlug: "creative-studios",
    clientLabel: "Client",
    clientName: "Studio Duo",
    made: "Development & Motion",
    readyIn: "4 weeks",
    shippedLine: "Gave a video studio a site as cinematic as its work.",
    brief: "Pixelworx produces commercial spots for global sports and entertainment brands. Their old site buried reels behind slow embeds and generic grids.",
    direction: "Full-bleed showreel stage, burnt-orange signature highlights, kinetic typography, and lightning-fast hover video previews.",
    outcome: "Delivered in 4 weeks with custom CMS for case reels and instant inquiry routing for creative directors.",
    palette: ["#ea580c", "#431407", "#ffedd5"],
    accentBg: "#c2410c",
    headline: "Stories engineered for the big screen.",
    subheadline: "Commercial direction, sports cinematography, and post-production for global brands.",
    badgeText: "REEL 2026",
    uiTheme: "dark",
    metrics: [
      { label: "Reel starts", value: "+64%" },
      { label: "Delivered", value: "4 weeks" },
      { label: "Case studies", value: "24 films" },
    ],
  },
  {
    num: "07",
    slug: "relay-automation",
    title: "Relay",
    subtitle: "Plain-English workflow automation platform",
    year: "2026",
    isConcept: true,
    types: ["SaaS", "Branding", "Web App"],
    industry: "SaaS & startups",
    industrySlug: "saas-startups",
    clientLabel: "Brand",
    clientName: "Relay",
    made: "Brand identity, design & development",
    readyIn: "4 weeks",
    shippedLine: "A SaaS homepage that lets the product explain itself.",
    brief: "Automation tools intimidate non-technical ops leads with tangled node graphs. Relay lets teams describe workflows in plain English.",
    direction: "Warm volcanic-orange glow over matte obsidian, live prompt-to-workflow previews, and transparent execution metrics.",
    outcome: "Cohesive dark-mode SaaS identity and interactive homepage built for self-serve activation.",
    palette: ["#f97316", "#1c1917", "#fed7aa"],
    accentBg: "#9a3412",
    headline: "Automate your business in plain English.",
    subheadline: "Describe the workflow once. Relay connects your CRM, billing, and inbox with human approvals built in.",
    badgeText: "AUTOMATION",
    uiTheme: "dark",
    metrics: [
      { label: "Setup time", value: "3 mins" },
      { label: "Workflows", value: "120+ kits" },
      { label: "Accuracy", value: "99.4%" },
    ],
  },
  {
    num: "08",
    slug: "ink-removal",
    title: "Ink Removal",
    subtitle: "National searchable laser clinic directory",
    year: "2026",
    types: ["Multipage Website", "No-code Build"],
    industry: "Directories & services",
    industrySlug: "directories-services",
    clientLabel: "Client",
    clientName: "Ink Removal",
    made: "Development & Local SEO",
    readyIn: "5 months",
    shippedLine: "A searchable directory built for local SEO.",
    brief: "Ink Removal needed to rank across hundreds of city and clinic searches while guiding anxious patients through laser technology comparisons.",
    direction: "Deep slate navy paired with high-contrast search controls, programmatic city pages, and verified clinic comparison cards.",
    outcome: "Programmatic SEO architecture supporting 400+ location pages with clean filtering and lead capture.",
    palette: ["#334155", "#0f172a", "#e2e8f0"],
    accentBg: "#1e293b",
    headline: "Find trusted laser tattoo removal clinics near you.",
    subheadline: "Compare verified clinics, laser tech, transparent session pricing, and real patient reviews.",
    badgeText: "400+ CLINICS",
    uiTheme: "dark",
    metrics: [
      { label: "City pages", value: "400+" },
      { label: "Organic lift", value: "4.2×" },
      { label: "Engagement", value: "3m 40s" },
    ],
  },
  {
    num: "09",
    slug: "westbridge-capital",
    title: "Westbridge Capital",
    subtitle: "Map-led commercial real estate investment site",
    year: "2026",
    isConcept: true,
    types: ["Landing Page", "Multipage Website"],
    industry: "Real estate",
    industrySlug: "real-estate",
    clientLabel: "Brand",
    clientName: "Westbridge Capital",
    made: "Design & Development",
    readyIn: "3 weeks",
    shippedLine: "A map-led investment site that lets investors see every building.",
    brief: "Institutional real estate firms often hide their portfolio behind vague statements. Westbridge wanted every asset inspectable on an interactive map.",
    direction: "Architectural forest green, crisp Swiss grid typography, interactive portfolio map markers, and downloadable quarterly investor memos.",
    outcome: "Elevated LP confidence with transparent asset metrics and direct fund inquiry scheduling.",
    palette: ["#14532d", "#052e16", "#ecfdf5"],
    accentBg: "#064e3b",
    headline: "Real estate for investors who think in decades.",
    subheadline: "Core-plus commercial and logistics assets across high-growth urban corridors.",
    badgeText: "$420M AUM",
    uiTheme: "light",
    metrics: [
      { label: "Portfolio", value: "28 assets" },
      { label: "Target IRR", value: "16.4%" },
      { label: "Speed", value: "98 / 100" },
    ],
  },
  {
    num: "10",
    slug: "pureray-solar",
    title: "PureRay Solar",
    subtitle: "Residential & commercial clean energy savings platform",
    year: "2026",
    isConcept: true,
    types: ["Multipage Website", "Landing Page"],
    industry: "Energy",
    industrySlug: "energy",
    clientLabel: "Brand",
    clientName: "PureRay Solar",
    made: "Design & Development",
    readyIn: "3 weeks",
    shippedLine: "A solar site that shows your savings before you book a survey.",
    brief: "Homeowners and commercial facility managers want concrete payback numbers before talking to a solar sales rep.",
    direction: "Sunlit olive-green and bright solar yellow accents with an instant monthly bill-to-savings calculator built directly into the hero.",
    outcome: "Doubled qualified roof survey bookings with transparent ROI modeling and financing breakdowns.",
    palette: ["#65a30d", "#1a2e05", "#ecfccb"],
    accentBg: "#3f6212",
    headline: "Reliable power, straight from your own roof.",
    subheadline: "Estimate your 24/7 solar + battery savings in 30 seconds before booking a free site survey.",
    badgeText: "24/7 POWER",
    uiTheme: "dark",
    metrics: [
      { label: "Payback est.", value: "2.8 yrs" },
      { label: "Survey leads", value: "2.4×" },
      { label: "Uptime", value: "99.9%" },
    ],
  },
  {
    num: "11",
    slug: "aster-atelier",
    title: "Aster & Co.",
    subtitle: "Minimalist luxury ecommerce & editorial lookbook",
    year: "2025",
    types: ["Ecommerce", "Branding", "Multipage Website"],
    industry: "Fashion & beauty",
    industrySlug: "fashion-beauty",
    clientLabel: "Brand",
    clientName: "Aster & Co.",
    made: "Brand identity & Shopify store",
    readyIn: "5 weeks",
    shippedLine: "A calm editorial storefront with effortless mobile checkout.",
    brief: "Aster & Co. needed a brand world and online flagship that felt tactile and architectural rather than cluttered with pop-ups.",
    direction: "Mineral slate greens, generous whitespace, editorial product photography frames, and an instant slide-out bag.",
    outcome: "34% faster checkout completion and higher repeat customer orders.",
    palette: ["#475569", "#1e293b", "#f1f5f9"],
    accentBg: "#334155",
    headline: "Architectural silhouettes for everyday motion.",
    subheadline: "Small-batch tailored essentials crafted in natural fabrics.",
    badgeText: "LOOKBOOK",
    uiTheme: "light",
    metrics: [
      { label: "Checkout lift", value: "+34%" },
      { label: "AOV", value: "$218" },
      { label: "Mobile speed", value: "0.9s" },
    ],
  },
  {
    num: "12",
    slug: "trackledger",
    title: "TrackLedger",
    subtitle: "Music royalty & studio split-sheet web app",
    year: "2025",
    types: ["Web App", "SaaS", "Branding"],
    industry: "Fintech",
    industrySlug: "fintech",
    clientLabel: "Brand",
    clientName: "TrackLedger",
    made: "Brand, Product UI & Next.js",
    readyIn: "7 weeks",
    shippedLine: "Credits and splits, settled right in the studio session.",
    brief: "Producers and songwriters lose millions in unclaimed royalties because split sheets stay trapped in WhatsApp chats.",
    direction: "Warm gold-yellow and deep midnight plum palette with one-tap session split signing and automated payout dashboards.",
    outcome: "Launched MVP to 1,200+ producers and labels across Lagos, London, and Atlanta.",
    palette: ["#eab308", "#1e1b2e", "#fef9c3"],
    accentBg: "#2e1065",
    headline: "Credits and splits, settled in the session.",
    subheadline: "Sign verified split sheets in 30 seconds and track every royalty stream automatically.",
    badgeText: "STUDIO LEDGER",
    uiTheme: "light",
    metrics: [
      { label: "Active users", value: "1,200+" },
      { label: "Sign time", value: "30 sec" },
      { label: "Splits logged", value: "8,400+" },
    ],
  },
];

export const INDUSTRIES: IndustryItem[] = [
  {
    num: "01",
    slug: "saas-startups",
    name: "SaaS & startups",
    count: 10,
    summary: "Product sites and web apps that explain the product and book demos.",
    problems: [
      "Visitors bounce because the hero sounds like generic buzzwords.",
      "The product is impressive, but prospects can't see how it works before signing up.",
      "Slow templates hurt credibility with enterprise buyers and investors.",
    ],
    featuredSlug: "leadpilot",
    projectSlugs: ["leadpilot", "loop-ai", "relay-automation"],
  },
  {
    num: "02",
    slug: "fashion-beauty",
    name: "Fashion & beauty",
    count: 3,
    summary: "Editorial storefronts and booking sites that turn taste into revenue.",
    problems: [
      "Generic store themes make a premium label look mass-market.",
      "Mobile shoppers abandon slow product galleries and confusing booking forms.",
    ],
    featuredSlug: "gild-beauty-bar",
    projectSlugs: ["gild-beauty-bar", "aster-atelier"],
  },
  {
    num: "03",
    slug: "real-estate",
    name: "Real estate",
    count: 3,
    summary: "Portfolio-first property and investment sites with clear asset data.",
    problems: [
      "Investors and buyers can't quickly inspect location, specs, and returns.",
      "Outdated brochures fail to capture qualified inquiries.",
    ],
    featuredSlug: "westbridge-capital",
    projectSlugs: ["westbridge-capital"],
  },
  {
    num: "04",
    slug: "personal-brands",
    name: "Personal brands",
    count: 3,
    summary: "Distinctive flagship sites for founders, executives, and creators.",
    problems: [
      "Link-tree pages undersell years of real authority and speaking work.",
      "No clear funnel for consulting, advisory, or press inquiries.",
    ],
    featuredSlug: "pixelworx-studio",
    projectSlugs: ["pixelworx-studio"],
  },
  {
    num: "05",
    slug: "health-wellness",
    name: "Health & wellness",
    count: 2,
    summary: "Calm, accessible clinic sites organized around patient needs and booking.",
    problems: [
      "Patients struggle to find insurance info, symptoms, and clear booking buttons.",
      "Slow mobile pages erode trust before the first appointment.",
    ],
    featuredSlug: "kora-health",
    projectSlugs: ["kora-health"],
  },
  {
    num: "06",
    slug: "fintech",
    name: "Fintech",
    count: 2,
    summary: "High-trust payment, treasury, and creator finance platforms.",
    problems: [
      "Financial products need instant credibility, compliance clarity, and transparent fee UX.",
      "Complex onboarding flows drop sign-ups before KYC.",
    ],
    featuredSlug: "montra-payments",
    projectSlugs: ["montra-payments", "trackledger"],
  },
  {
    num: "07",
    slug: "creative-studios",
    name: "Creative studios",
    count: 2,
    summary: "Cinematic portfolios that let films, campaigns, and case studies shine.",
    problems: [
      "Heavy videos stall page loads and kill mobile playback.",
      "Prospective clients don't see scope, outcomes, or how to start a brief.",
    ],
    featuredSlug: "pixelworx-studio",
    projectSlugs: ["pixelworx-studio"],
  },
  {
    num: "08",
    slug: "directories-services",
    name: "Directories & services",
    count: 2,
    summary: "Searchable multi-location directories engineered for local SEO.",
    problems: [
      "Thin city pages fail to rank on Google.",
      "Visitors need fast filtering without clunky page reloads.",
    ],
    featuredSlug: "ink-removal",
    projectSlugs: ["ink-removal"],
  },
  {
    num: "09",
    slug: "energy",
    name: "Energy",
    count: 1,
    summary: "Clean energy sites with interactive savings calculators and survey booking.",
    problems: [
      "Homeowners want payback clarity before requesting a technical quote.",
    ],
    featuredSlug: "pureray-solar",
    projectSlugs: ["pureray-solar"],
  },
];

export const BRAND_BOARDS: BrandBoardItem[] = [
  {
    id: "leadpilot",
    name: "Leadpilot",
    slug: "leadpilot",
    swatches: ["#16a34a", "#052e16", "#dcfce7"],
    brandDesc:
      "A paper-plane arrow that reads as forward motion, navigation and a lead moving toward revenue. Growth green on navy, with stacked and horizontal lockups and app icons.",
    websiteDesc:
      "Interactive SaaS homepage walking prospects through live lead enrichment, automated outreach, and CRM handoff before they ever book a demo.",
    tagline: "YOUR AI SALES ASSISTANT",
    fontName: "Plus Jakarta Sans",
    conceptNotes: ["Forward movement", "Navigation / Pilot", "Lead progression"],
    uiTheme: "light",
    websiteHeadline: "More qualified leads, less manual work.",
    websiteSub: "Research, qualify, follow up, close — with AI.",
  },
  {
    id: "montra-payments",
    name: "Montra Payments",
    slug: "montra-payments",
    swatches: ["#2dd4bf", "#0f766e", "#f0fdfa"],
    brandDesc:
      "Precision geometric currency mark paired with luminous liquidity teal on deep obsidian. Built to read cleanly on debit cards, dashboards, and global billboards.",
    websiteDesc:
      "High-trust B2B treasury site with live cross-border FX settlement previews and multi-currency wallet breakdowns.",
    tagline: "BORDERLESS TREASURY",
    fontName: "Archivo & Inter",
    conceptNotes: ["Global corridors", "Instant liquidity", "Enterprise trust"],
    uiTheme: "dark",
    websiteHeadline: "Pay across Africa and the world in seconds.",
    websiteSub: "Multi-currency accounts with real-time FX settlement.",
  },
  {
    id: "loop-ai",
    name: "Loop",
    slug: "loop-ai",
    swatches: ["#2563eb", "#1d4ed8", "#ffffff"],
    brandDesc:
      "Continuous ribbon emblem symbolizing closed feedback loops from meeting notes to shipped tasks. Electric cobalt blue paired with crisp neutral UI surfaces.",
    websiteDesc:
      "Bright, playful SaaS product site highlighting real-time Linear, Slack, and Notion syncing instead of generic call transcripts.",
    tagline: "MEETING TEAMMATE",
    fontName: "Plus Jakarta Sans",
    conceptNotes: ["Closed loop", "Team alignment", "Zero dropped tasks"],
    uiTheme: "light",
    websiteHeadline: "Meet Loop, your meeting teammate.",
    websiteSub: "Every call turned into assigned tickets and crisp follow-ups.",
  },
  {
    id: "relay-automation",
    name: "Relay",
    slug: "relay-automation",
    swatches: ["#f97316", "#fdba74", "#1c1917"],
    brandDesc:
      "Warm kinetic spark identity that makes automation feel human and approachable. Signal orange accents over matte charcoal for instant UI hierarchy.",
    websiteDesc:
      "Interactive plain-English automation builder embedded directly above the fold so ops teams test real workflows immediately.",
    tagline: "PLAIN-ENGLISH AUTOMATION",
    fontName: "Archivo Variable",
    conceptNotes: ["Human-in-the-loop", "Instant trigger", "Zero boilerplate"],
    uiTheme: "dark",
    websiteHeadline: "Automate your business in plain English.",
    websiteSub: "Connect your tools with human approvals built in.",
  },
  {
    id: "aster-atelier",
    name: "Aster & Co.",
    slug: "aster-atelier",
    swatches: ["#334155", "#64748b", "#f8fafc"],
    brandDesc:
      "Architectural serif monogram and mineral slate palette designed for luxury packaging, woven garment labels, and calm digital lookbooks.",
    websiteDesc:
      "High-speed editorial storefront with seamless size guides, tactile photography framing, and one-tap slide-out bag.",
    tagline: "MODERN TAILORING",
    fontName: "Playfair & Jakarta",
    conceptNotes: ["Tactile fabric", "Calm luxury", "Editorial precision"],
    uiTheme: "light",
    websiteHeadline: "Architectural silhouettes for everyday motion.",
    websiteSub: "Small-batch wardrobe essentials built to last.",
  },
  {
    id: "trackledger",
    name: "TrackLedger",
    slug: "trackledger",
    swatches: ["#facc15", "#2e1065", "#fefce8"],
    brandDesc:
      "Soundwave ledger emblem pairing warm studio gold with deep vinyl plum — energetic enough for artists, structured enough for publishing rights.",
    websiteDesc:
      "Creator fintech web app and marketing site built for signing verified music split sheets right inside the recording session.",
    tagline: "ROYALTIES & SPLITS",
    fontName: "Archivo & Mono",
    conceptNotes: ["Verified credits", "Instant splits", "Transparent payouts"],
    uiTheme: "light",
    websiteHeadline: "Credits and splits, settled in the session.",
    websiteSub: "Sign split sheets in 30 seconds and track every royalty stream.",
  },
  {
    id: "tunde-adekunle",
    name: "Tunde Adekunle",
    slug: "about",
    swatches: ["#7657ff", "#111111", "#f6f4fa"],
    brandDesc:
      "A tactile neighborhood-shop aesthetic meets precision software engineering: scalloped awnings, thermal order receipts, perforated comment cards, and electric studio violet.",
    websiteDesc:
      "The exact portfolio you're exploring right now — engineered in Next.js with interactive ticket printers, live quote receipts, and a draggable studio ID badge.",
    tagline: "DESIGN · BUILD · AUTOMATE",
    fontName: "Archivo + JetBrains Mono",
    conceptNotes: ["Tactile receipts", "Signature craft", "One-person velocity"],
    uiTheme: "light",
    websiteHeadline: "Websites, brands & apps, designed, built and launched.",
    websiteSub: "One person from the first call to launch day.",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: 1,
    code: "BRIEF",
    label: "Brief",
    title: "A 30-minute call",
    stamp: "DAY 1",
    description:
      "We talk goals, users and deadlines. Within a day you get a fixed-price proposal and clear schedule, so there are no surprises later.",
    deliverable: "Fixed quote + timeline proposal",
  },
  {
    step: 2,
    code: "PLAN",
    label: "Plan",
    title: "Sitemap & wireframes",
    stamp: "DAYS 2–4",
    description:
      "Before touching colors or code, we nail the page hierarchy, messaging flow, and key user journeys so every section earns its place.",
    deliverable: "Approved sitemap & copy structure",
  },
  {
    step: 3,
    code: "DESIGN",
    label: "Design",
    title: "Visual direction in Figma",
    stamp: "WEEKS 1–2",
    description:
      "I design the full visual system and key screens in Figma with short Loom walkthroughs so you can give crisp feedback without endless meetings.",
    deliverable: "Interactive Figma prototype + 2 revision rounds",
  },
  {
    step: 4,
    code: "BUILD",
    label: "Build",
    title: "Code, CMS & motion",
    stamp: "WEEKS 2–4",
    description:
      "I engineer the site or app in Next.js, Framer, or Webflow with responsive polish, smooth micro-interactions, technical SEO, and clean CMS collections.",
    deliverable: "Live staging URL + QA across devices",
  },
  {
    step: 5,
    code: "LAUNCH",
    label: "Launch",
    title: "Ship & 30 days support",
    stamp: "LAUNCH DAY",
    description:
      "We connect your domain, verify analytics and social previews, and record a handover video for your team — plus 30 days of free post-launch support.",
    deliverable: "Live production site + handover video",
  },
];

export const REVIEWS: ReviewItem[] = [
  {
    num: "001",
    quote:
      "If you're looking for a developer who can ship an MVP fast and then layer on UX improvements iteration by iteration (functional first, enhanced second, polished third), Tunde is exactly that. He understands both the design and engineering levers, which makes the build process faster and the output better.",
    name: 'Airion "AJ" WC',
    role: "Head of Engagement, Ink Removal",
    initials: "AJ",
    avatarBg: "#2e4057",
  },
  {
    num: "002",
    quote:
      "Tunde is incredibly effective, responsive, and has a sharp design eye. He was proactive in proposing design ideas, setting up meetings to sync on strategy, and streamlining work. I definitely plan to work with him again.",
    name: "Christien Williams",
    role: "CEO, Koi",
    initials: "CW",
    avatarBg: "#1d4ed8",
  },
  {
    num: "003",
    quote:
      "Tunde was an exceptional collaborator, remarkably quick, highly communicative, and consistently reliable. I truly couldn't have asked for a better experience from kickoff to launch.",
    name: "Nico Gibson",
    role: "Design Leader, IDEO",
    initials: "NG",
    avatarBg: "#4c1d95",
  },
  {
    num: "004",
    quote:
      "Tunde is our go-to designer and engineer, not just for builds. He has a great product eye and tells you honestly when something will not work, with clear recommended alternatives.",
    name: "Scott Ryerson",
    role: "Founder, Flannel AI",
    initials: "SR",
    avatarBg: "#0f766e",
  },
  {
    num: "005",
    quote:
      "His efforts always went beyond the assigned tasks and brought fresh product ideas that shaped the projects we worked on together. I recommend his passion and skills to any team looking for something memorable.",
    name: "Leonardo Koomen",
    role: "Founder, IDS Company",
    initials: "LK",
    avatarBg: "#b45309",
  },
  {
    num: "006",
    quote:
      "Trustworthy, punctual and professional, and he stayed right within budget. Tunde solved several difficult technical and layout problems in creative ways without slowing down our launch.",
    name: "Paola Morrongiello",
    role: "Founder, HelloPaola",
    initials: "PM",
    avatarBg: "#9d174d",
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "nextjs-vs-framer-website-cost",
    title: "How Much Does a Custom Website Cost in 2026?",
    category: "Pricing",
    readTime: "7 MIN READ",
    date: "31 OCT 2026",
    excerpt:
      "What a custom Next.js or Framer website costs in 2026: templates vs. bespoke design, full multipage builds, monthly hosting, and the extras founders forget.",
    whyNow: "Transparent pricing saves everyone three discovery calls. Here are the real ranges from projects I've shipped.",
    accent: "#7657ff",
    sections: [
      {
        id: "the-short-answer",
        heading: "The short answer",
        paragraphs: [
          "Most founder-ready websites fall into three clean tiers: a focused landing page ($1,200–$2,000), a full multipage company site ($2,500–$5,500), or a custom web app / ecommerce platform ($3,500–$12,000+).",
          "What changes the price isn't just page count — it's whether your messaging and brand identity are already clear, how much custom interactive logic you need, and how fast you need it shipped.",
        ],
      },
      {
        id: "cost-breakdown",
        heading: "Real-world tier breakdown",
        paragraphs: [
          "Below is the exact breakdown I share with founders before we write a single line of code:",
        ],
      },
      {
        id: "hidden-extras",
        heading: "The extras people forget to budget for",
        paragraphs: [
          "Even after the build ships, plan for your domain renewal ($12–$60/yr), hosting (Vercel or Framer $0–$30/mo), transactional email, and ongoing analytics.",
        ],
        bullets: [
          "Brand identity & logo system if you're launching from scratch ($800+)",
          "Custom copywriting or customer interviews",
          "Third-party integrations like HubSpot, Stripe, or custom AI endpoints",
        ],
      },
    ],
    table: {
      headers: ["Project Type", "Typical Price", "Timeline", "Best For"],
      rows: [
        ["Landing Page", "$1,200 – $2,000", "1 – 2 weeks", "Launches, waitlists, ad campaigns"],
        ["Multipage Site", "$2,500 – $5,500", "3 – 6 weeks", "Startups, studios, B2B companies"],
        ["Ecommerce Store", "$3,000 – $7,000", "3 – 8 weeks", "DTC brands & digital stores"],
        ["Web App / MVP", "$3,500 – $12,000+", "4 – 10 weeks", "SaaS products & custom portals"],
      ],
    },
  },
  {
    slug: "how-to-hire-a-freelance-web-designer",
    title: "How to Hire a Freelance Web Designer (and Avoid the Usual Mistakes)",
    category: "Guides",
    readTime: "8 MIN READ",
    date: "24 OCT 2026",
    excerpt:
      "Where to find great independent designers, how to read a portfolio past pretty shots, the questions to ask, fair contracts, and the red flags to avoid.",
    whyNow: "Hiring the wrong freelancer costs more in lost momentum than in invoice fees.",
    accent: "#4f46e5",
    sections: [
      {
        id: "read-past-shots",
        heading: "How to read a portfolio properly",
        paragraphs: [
          "Don't just glance at Dribbble shots. Click live URLs on your phone, test how fast pages load, check whether the copy actually explains what the business sells, and notice how forms behave.",
          "Great designers think about conversion, readability, and maintainability — not just hero animations.",
        ],
      },
      {
        id: "questions-to-ask",
        heading: "5 questions to ask on the kickoff call",
        paragraphs: [
          "Before paying a deposit, make sure you get concrete answers to these five questions:",
        ],
        bullets: [
          "Will I work directly with the person designing and building the site?",
          "Is the price fixed upfront, and what counts as out of scope?",
          "How will I edit text, blog posts, or case studies after launch?",
          "Do you handle technical SEO, Open Graph tags, and mobile QA?",
          "What support is included after we go live?",
        ],
      },
    ],
  },
  {
    slug: "medical-clinic-website-design",
    title: "Medical Website Design: What Patients Need From a Clinic Website",
    category: "Guides",
    readTime: "8 MIN READ",
    date: "18 OCT 2026",
    excerpt:
      "What a clinic website needs in 2026: online booking, services organized around symptoms, clear prices and insurance, trust signals and fast mobile speed.",
    whyNow: "Over 75% of patients visit a clinic website on mobile while deciding whether to book.",
    accent: "#0ea5e9",
    sections: [
      {
        id: "symptom-first-nav",
        heading: "Organize services around symptoms, not jargon",
        paragraphs: [
          "Patients rarely search for clinical department acronyms. Structure your navigation around plain-English concerns, transparent consultation fees, and clear next steps.",
        ],
      },
      {
        id: "mobile-booking",
        heading: "Booking should take under 60 seconds on a phone",
        paragraphs: [
          "Eliminate PDFs that have to be printed and scanned. Embed a crisp mobile booking flow with real-time slot confirmation and SMS reminders.",
        ],
      },
    ],
  },
  {
    slug: "framer-vs-nextjs-for-startups",
    title: "Next.js vs Framer in 2026: Which One Should Your Startup Pick?",
    category: "Framer & Webflow",
    readTime: "6 MIN READ",
    date: "10 OCT 2026",
    excerpt:
      "A practical engineering breakdown of when to ship your marketing site in Framer vs. building custom in Next.js App Router.",
    whyNow: "Picking the wrong stack means rebuilding six months later.",
    accent: "#8b5cf6",
    sections: [
      {
        id: "when-framer",
        heading: "Pick Framer when marketing velocity wins",
        paragraphs: [
          "If your growth team ships new campaign pages every week and wants visual canvas control without waiting on pull requests, Framer is unbeatable.",
        ],
      },
      {
        id: "when-nextjs",
        heading: "Pick Next.js when product & marketing merge",
        paragraphs: [
          "If you need interactive calculators, authenticated tools, programmatic SEO at scale, custom API routes, or zero vendor lock-in, Next.js is the clear winner.",
        ],
      },
    ],
  },
  {
    slug: "shipping-saas-mvp-in-6-weeks",
    title: "How to Scope and Ship a SaaS MVP in 6 Weeks Without Cutting Corners",
    category: "Web apps",
    readTime: "9 MIN READ",
    date: "02 OCT 2026",
    excerpt:
      "How solo founders and seed teams cut scope intelligently, design functional-first UI, and get paying users on day 42.",
    whyNow: "Speed beats perfection, but ugly broken software kills trust.",
    accent: "#16a34a",
    sections: [
      {
        id: "core-loop",
        heading: "Build the core value loop first",
        paragraphs: [
          "Every feature that doesn't directly serve your user's core workflow belongs in V2. Nail onboarding, the signature interaction, and billing first.",
        ],
      },
    ],
  },
  {
    slug: "brand-and-website-together",
    title: "Why Designing Your Brand and Website Together Saves 4 Weeks",
    category: "Branding",
    readTime: "5 MIN READ",
    date: "22 SEP 2026",
    excerpt:
      "Why handing a static PDF brand book to a separate web agency creates friction — and how unified brand + web sprints ship stronger work faster.",
    whyNow: "Your website IS your brand for 95% of your customers.",
    accent: "#ea580c",
    sections: [
      {
        id: "tested-in-ui",
        heading: "Test colors and type on real interfaces immediately",
        paragraphs: [
          "A palette that looks artsy on a poster can fail contrast checks on buttons and forms. Designing brand and UI in one sprint guarantees harmony from day one.",
        ],
      },
    ],
  },
];

export const HOME_FAQS = [
  {
    code: "Q-01",
    q: "What can you build for me?",
    a: "Websites, landing pages, multipage company sites, web apps and SaaS products, ecommerce stores, brand identities, and AI-powered automations. I work in code (Next.js, React, TypeScript) and no-code (Framer, Webflow, Shopify) depending on what suits you best.",
  },
  {
    code: "Q-02",
    q: "How long does a project take?",
    a: "Landing pages ship in 1–2 weeks. Brand + multipage websites typically take 3–6 weeks. Full-stack web apps and SaaS MVPs take 4–10 weeks depending on scope. You get a firm launch date before we start.",
  },
  {
    code: "Q-03",
    q: "What does it cost?",
    a: "Brand identities start at $800, landing pages from $1,200, multipage websites from $2,500, ecommerce stores from $3,000, and web apps from $3,500. Every project is quoted at a fixed price upfront — usually split 50% to start and 50% on launch.",
  },
  {
    code: "Q-04",
    q: "Can I edit the site myself after launch?",
    a: "Yes. Every site includes a clean CMS setup and a short Loom handover video so you or your team can update copy, swap images, publish blog posts, or add case studies without touching code.",
  },
  {
    code: "Q-05",
    q: "Do you help with SEO and copy?",
    a: "Yes. Technical SEO (semantic HTML, meta tags, Open Graph previews, sitemap, Core Web Vitals speed) is built into every project, and I help tighten headlines and structure copy so visitors actually convert.",
  },
  {
    code: "Q-06",
    q: "What happens after launch?",
    a: "Every project comes with 30 days of free post-launch support for bug fixes, quick tweaks, and team questions. After that, you can book ad-hoc sprints or a light monthly retainer whenever you need new pages.",
  },
];

export const FAQ_PROMPTS = [
  "Do you work with clients outside Nigeria?",
  "How much for an online store?",
  "Can you redesign my Webflow site?",
];

export function answerCustomFaq(question: string): string {
  const q = question.toLowerCase();
  if (q.includes("nigeria") || q.includes("outside") || q.includes("worldwide") || q.includes("timezone") || q.includes("us") || q.includes("uk")) {
    return "Yes — over 80% of my clients are in the US, UK, Canada, and Europe. Lagos (GMT+1) overlaps cleanly with UK/EU all day and US East Coast mornings, and I run tight async updates with Loom so timezone never slows us down.";
  }
  if (q.includes("store") || q.includes("shopify") || q.includes("ecommerce") || q.includes("shop")) {
    return "Ecommerce stores start from $3,000 and ship in 3 to 8 weeks. That includes custom storefront UX, product page design, Shopify or headless Next.js build, payment setup (Stripe, Paystack, Shopify Payments), and mobile checkout optimization.";
  }
  if (q.includes("webflow") || q.includes("redesign") || q.includes("framer") || q.includes("migrate")) {
    return "Absolutely. I regularly redesign existing Webflow, WordPress, and Framer sites — or migrate them to Next.js or Framer while preserving your URL structure, 301 redirects, and SEO rankings.";
  }
  if (q.includes("ai") || q.includes("automat") || q.includes("bot") || q.includes("agent")) {
    return "AI & automation builds start from $1,000 (1–4 weeks). I build custom AI assistants, lead qualification flows, and CRM/Slack/email automations wired directly into your existing tools.";
  }
  if (q.includes("agency") || q.includes("white") || q.includes("partner")) {
    return "Yes! I partner white-label with design studios and agencies — you own the client relationship and design, and I build cleanly in your workspace at a fixed upfront rate with zero credits in the build.";
  }
  if (q.includes("price") || q.includes("cost") || q.includes("budget") || q.includes("much")) {
    return "Starting prices: Branding $800, AI & Automation $1,000, Landing Pages $1,200, No-code Builds $1,500, Multipage Sites $2,500, Ecommerce $3,000, and Web Apps $3,500. Send a quick brief on the Contact page for an exact fixed quote within 24 hours.";
  }
  return `Great question about "${question.trim()}". Short answer: I handle design, engineering, and launch end-to-end with fixed upfront pricing and 30 days of free post-launch support. Drop a quick note on the Contact page and I'll reply within 24 hours with specifics for your project.`;
}
