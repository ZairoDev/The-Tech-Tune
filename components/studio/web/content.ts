export type StartingPoint = {
  id: "scratch" | "redesign" | "upgrade";
  num: string;
  tag: string;
  title: string;
  lead: string;
  tone: "purple" | "lime" | "sand";
  chips: readonly string[];
};

export const startingPoints: readonly StartingPoint[] = [
  {
    id: "scratch",
    num: "01",
    tag: "From scratch",
    title: "Blank page to live.",
    lead: "New business or fresh launch? We take rough notes to a fast custom domain.",
    tone: "purple",
    chips: ["Sitemap & copy flow", "Custom UI", "Domain & launch"],
  },
  {
    id: "redesign",
    num: "02",
    tag: "Redesign & rebuild",
    title: "Old site, rebuilt right.",
    lead: "Keep the brand equity, drop the sluggish template and keep your SEO intact.",
    tone: "lime",
    chips: ["UX & speed audit", "Mobile overhaul", "301 redirects"],
  },
  {
    id: "upgrade",
    num: "03",
    tag: "Fix & expand",
    title: "Upgrade what’s live.",
    lead: "Not ready for a full rebuild? Add campaign pages, new flows or speed fixes.",
    tone: "sand",
    chips: ["Landing pages", "Speed rescue", "Tool integrations"],
  },
] as const;

export type WebFormatId = "company" | "redesign" | "launch" | "commerce" | "app";

export type WebFormat = {
  id: WebFormatId;
  label: string;
  tone: "purple" | "lime" | "coral" | "sand" | "lilac";
  headline: string;
  summary: string;
  deliverables: readonly string[];
  output: string;
  bestFor: string;
  relatedLinks?: readonly { href: string; label: string }[];
};

export const webFormats: readonly WebFormat[] = [
  {
    id: "company",
    label: "Company & brand sites",
    tone: "purple",
    headline: "Say what you do in five seconds.",
    summary:
      "Multi-page business websites shaped around clear offers, proof of work and frictionless enquiries.",
    deliverables: [
      "Buyer-focused page structure",
      "Custom desktop & phone design",
      "Editable CMS & lead routing",
    ],
    output: "A credible home base that works around the clock.",
    bestFor: "Agencies, studios, B2B teams, clinics & growing brands",
  },
  {
    id: "redesign",
    label: "Website redesigns",
    tone: "sand",
    headline: "Keep the equity. Drop the drag.",
    summary:
      "A full visual refresh and clean code rebuild when your business has outgrown its current site.",
    deliverables: [
      "UX, speed & mobile audit",
      "Fresh visual system & clearer CTAs",
      "Redirect map to protect rankings",
    ],
    output: "Your site transformed without losing search history.",
    bestFor: "Businesses stuck on slow themes or dated builders",
  },
  {
    id: "launch",
    label: "Product & campaign pages",
    tone: "lime",
    headline: "One page. One clear action.",
    summary:
      "Fast, focused landing pages engineered to turn paid clicks and launches into enquiries.",
    deliverables: [
      "Mobile-first story & proof blocks",
      "Interactive demos or estimators",
      "Instant load & campaign tracking",
    ],
    output: "A focused page built to convert attention.",
    bestFor: "Product drops, ad campaigns, events & waitlists",
  },
  {
    id: "commerce",
    label: "Storefronts & catalogues",
    tone: "lilac",
    headline: "Make browsing feel effortless.",
    summary:
      "Product-rich sites and custom online stores with sharp imagery, clean filters and smooth checkout.",
    deliverables: [
      "Custom product & collection views",
      "Fast mobile checkout & gateways",
      "Clean stock & order back-office",
    ],
    output: "A storefront that sells cleanly on every screen.",
    bestFor: "D2C brands, retail catalogues & multi-SKU shops",
    relatedLinks: [{ href: "/ecom", label: "Explore eCommerce builds" }],
  },
  {
    id: "app",
    label: "Custom web apps & portals",
    tone: "coral",
    headline: "Software shaped around the work.",
    summary:
      "Client portals, booking platforms and internal dashboards built with clean front-end architecture.",
    deliverables: [
      "Role-based access & live views",
      "Fast search, tables & workflows",
      "API, calendar & payment wiring",
    ],
    output: "A dependable tool your team uses every day.",
    bestFor: "Portals, booking systems, CRMs & SaaS products",
    relatedLinks: [
      { href: "/crm", label: "Custom CRM" },
      { href: "/rental", label: "Rental platforms" },
    ],
  },
] as const;

export type SampleProject = {
  id: string;
  name: string;
  location: string;
  year: string;
  area: string;
  image: string;
  alt: string;
  summary: string;
};

export const sampleProjects: readonly SampleProject[] = [
  {
    id: "pine-house",
    name: "Pine House",
    location: "Kasauli Hills",
    year: "2026",
    area: "240 sq m",
    image: "/images/design/arch.webp",
    alt: "Concrete and glass pavilion house set among pine trees in warm late sunlight.",
    summary: "Board-formed concrete and deep overhangs framed for late-afternoon sun.",
  },
  {
    id: "villa-solis",
    name: "Villa Solis",
    location: "Alibaug Coast",
    year: "2026",
    area: "310 sq m",
    image: "/images/design/hotel.webp",
    alt: "Arched lime-plaster courtyard overlooking a calm coastal pool.",
    summary: "Lime-washed arches, shaded stone terraces and cross-ventilated courtyards.",
  },
  {
    id: "dew-studio",
    name: "Dew House",
    location: "Goa Studio",
    year: "2026",
    area: "D2C Flagship",
    image: "/images/design/dew-stone.webp",
    alt: "Minimal skincare glass bottle resting on sunlit travertine stone.",
    summary: "Warm stone textures, tactile product cards and two-tap mobile checkout.",
  },
] as const;

export const architecturePillars = [
  {
    title: "Fast on real phones",
    note: "Lean code and modern image sizing so pages feel instant on mobile data.",
  },
  {
    title: "Built for search",
    note: "Clean URLs, semantic HTML, metadata and sitemaps baked in from day one.",
  },
  {
    title: "Simple to update",
    note: "Swap copy, photos or publish new pages without breaking the layout.",
  },
  {
    title: "100% yours to own",
    note: "Clean TypeScript and CSS hosted where you choose — zero theme lock-in.",
  },
] as const;

export const launchChecklist = [
  "Domain & SSL setup",
  "Mobile & browser QA",
  "301 redirect safety",
  "SEO & social previews",
  "Editable CMS handoff",
  "Full source ownership",
] as const;

export const webStages = [
  {
    title: "Discover",
    tone: "strategy",
    description:
      "We align on your offer, audit your current site if you have one, and lock the sitemap and goals.",
    output: "A clear brief and sitemap we can build from",
  },
  {
    title: "Design",
    tone: "design",
    description:
      "We craft the typography, visual system and desktop + phone layouts so you approve real screens early.",
    output: "Approved designs and a clickable prototype",
  },
  {
    title: "Develop",
    tone: "develop",
    description:
      "We build clean, fast code, connect your CMS, forms or third-party tools, and test on real devices.",
    output: "A private staging site you can click through",
  },
  {
    title: "Launch",
    tone: "grow",
    description:
      "We check speed, technical SEO and redirects, deploy cleanly without downtime, and hand over full control.",
    output: "A live website your team can run with confidence",
  },
] as const;

export const webSpecialties = [
  {
    href: "/ecom",
    label: "E-commerce",
    note: "Custom storefronts paired with an order & stock admin.",
  },
  {
    href: "/crm",
    label: "Custom CRM",
    note: "Leads, pipelines and follow-ups shaped around your team.",
  },
  {
    href: "/rental",
    label: "Rental platforms",
    note: "Property search, availability and direct booking enquiries.",
  },
  {
    href: "/mobile",
    label: "Mobile development",
    note: "iOS and Android apps built for customers on the move.",
  },
  {
    href: "/seo",
    label: "Technical SEO",
    note: "Structure and copy built to earn long-term search traffic.",
  },
] as const;

export const webFaqs = [
  {
    q: "Can you build a brand-new website completely from scratch?",
    a: "Yes. Even starting from rough notes, we handle the sitemap, design, copy structure, engineering, domain setup and launch.",
  },
  {
    q: "Can you redesign and redevelop our current website?",
    a: "Yes. We audit what works today, redesign the visuals and mobile experience, rebuild on clean code, and map 301 redirects so your search rankings stay safe.",
  },
  {
    q: "Will our team be able to edit text, images and pages?",
    a: "Yes. We set up a clean CMS so your team can update copy, swap photos and publish new pages without breaking spacing or calling a developer.",
  },
  {
    q: "Can you connect WhatsApp, CRM, booking calendars or payments?",
    a: "Yes. We wire enquiry forms straight to your email or CRM, add WhatsApp or calendar booking flows, connect payment gateways and set up analytics.",
  },
  {
    q: "How long does a website build or redesign take?",
    a: "Focused launch pages typically take 2–3 weeks; multi-page company websites and full redesigns usually take 4–8 weeks with clear milestones agreed upfront.",
  },
  {
    q: "Do we own the domain, design files and code?",
    a: "100%. Your domain stays in your account and you own the finished codebase and assets with zero proprietary lock-in.",
  },
] as const;
