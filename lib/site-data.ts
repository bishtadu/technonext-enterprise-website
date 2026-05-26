import {
  Activity,
  BarChart3,
  Boxes,
  BrainCircuit,
  BriefcaseBusiness,
  Building2,
  CheckCircle2,
  CloudCog,
  Code2,
  Cpu,
  DatabaseZap,
  Factory,
  Globe2,
  Layers3,
  LockKeyhole,
  MapPinned,
  MonitorSmartphone,
  Network,
  Plane,
  Rocket,
  Route,
  SearchCheck,
  ShieldCheck,
  Ship,
  ShoppingCart,
  Sparkles,
  TestTube2,
  Truck,
  UsersRound,
  Warehouse,
  Workflow
} from "lucide-react";

export const site = {
  name: "Technonext Technologies Pvt Ltd",
  legalName: "TechnoNext Software Limited",
  shortName: "Technonext",
  tagline: "Innovating the future of logistics technology.",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://technonext.com",
  phone: "+880 9613 778899",
  email: "info@technonext.com",
  address: "Navana Tower, 45 Gulshan South C/A, Circle 1, Dhaka 1212, Bangladesh",
  logo: "/images/brand/technonext-logo-primary.png"
};

export const navItems = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Solutions", href: "/logistics-solutions" },
  { label: "Industries", href: "/industries" },
  { label: "Careers", href: "/careers" },
  { label: "Blog", href: "/blog" }
];

export const primaryPages = [
  "",
  "/about",
  "/services",
  "/logistics-solutions",
  "/software-development",
  "/freight-technology",
  "/industries",
  "/careers",
  "/blog",
  "/contact",
  "/privacy-policy",
  "/terms-and-conditions"
];

export const heroStats = [
  { label: "Enterprise team", value: "550+", icon: UsersRound },
  { label: "Products shipped", value: "50+", icon: Rocket },
  { label: "Client satisfaction", value: "99%", icon: CheckCircle2 },
  { label: "Delivery disciplines", value: "8+", icon: Layers3 }
];

export const clientLogos = [
  "Cartup",
  "FirstTrip",
  "Triplover",
  "TravelChamp",
  "TakeOff Travels",
  "Foodi",
  "Dhaka Mail",
  "Make Fly"
];

export const services = [
  {
    title: "Custom Software Development",
    slug: "custom-software-development",
    icon: Code2,
    description: "Design and build resilient web, mobile, SaaS, ERP, and operational platforms for complex enterprise workflows.",
    bullets: ["Product discovery", "Full-stack engineering", "Platform modernization"]
  },
  {
    title: "Logistics Platform Engineering",
    slug: "logistics-platform-engineering",
    icon: Truck,
    description: "Freight, courier, dispatch, warehouse, booking, visibility, and control tower systems built for scale.",
    bullets: ["Shipment visibility", "Route optimization", "Ops dashboards"]
  },
  {
    title: "AI & ML Solutions",
    slug: "ai-ml-solutions",
    icon: BrainCircuit,
    description: "Forecasting, intelligent automation, anomaly detection, document intelligence, and workflow copilots.",
    bullets: ["Demand forecasting", "Document automation", "AI operations"]
  },
  {
    title: "UI/UX & Product Design",
    slug: "ui-ux-product-design",
    icon: MonitorSmartphone,
    description: "Enterprise interfaces, dashboards, design systems, and user journeys shaped for repeated operational use.",
    bullets: ["Design systems", "Control panels", "Mobile workflows"]
  },
  {
    title: "DevOps & Cloud Engineering",
    slug: "devops-cloud-engineering",
    icon: CloudCog,
    description: "Cloud-native architecture, CI/CD, observability, performance tuning, and production reliability programs.",
    bullets: ["Vercel/AWS hosting", "CI/CD", "Monitoring"]
  },
  {
    title: "Cybersecurity & QA",
    slug: "cybersecurity-qa",
    icon: LockKeyhole,
    description: "Security hardening, test automation, manual QA, performance checks, and release governance.",
    bullets: ["Security reviews", "Automated testing", "Release QA"]
  },
  {
    title: "System Integration",
    slug: "system-integration",
    icon: Network,
    description: "Connect CRMs, ERPs, payment systems, logistics APIs, analytics, and legacy platforms through clean contracts.",
    bullets: ["API design", "ERP/CRM links", "Data pipelines"]
  },
  {
    title: "Dedicated Teams",
    slug: "dedicated-teams",
    icon: BriefcaseBusiness,
    description: "Scale delivery with embedded engineers, QA, DevOps, designers, and product teams under clear governance.",
    bullets: ["Team augmentation", "Agile squads", "Delivery management"]
  }
];

export const logisticsSolutions = [
  {
    title: "Freight Control Tower",
    icon: Globe2,
    description: "A unified command center for shipment status, exceptions, lane performance, carrier visibility, and customer updates."
  },
  {
    title: "Courier & Last-mile Routing",
    icon: Route,
    description: "Dispatch planning, rider allocation, delivery proof, route performance, and automated customer notifications."
  },
  {
    title: "Warehouse & Fulfillment",
    icon: Warehouse,
    description: "Inventory movements, picking workflows, returns, stock accuracy, and operational dashboards."
  },
  {
    title: "Rate, Booking & Compliance",
    icon: Ship,
    description: "Rate management, booking flows, documentation, approvals, and audit-ready freight operations."
  }
];

export const freightModules = [
  "Shipment tracking",
  "Air, ocean and road freight workflows",
  "Rate management",
  "Carrier and vendor portals",
  "Booking engines",
  "Document automation",
  "Customs and compliance workflows",
  "Analytics and exception alerts"
];

export const industries = [
  { name: "Logistics & Freight", icon: Truck, text: "Control tower, booking, routing, shipment visibility, and performance analytics." },
  { name: "Aviation & OTA", icon: Plane, text: "Travel booking engines, ticketing flows, supplier integrations, and consumer apps." },
  { name: "Ecommerce & Retail", icon: ShoppingCart, text: "Marketplace systems, order orchestration, payments, fulfillment, and returns." },
  { name: "Courier & Delivery", icon: MapPinned, text: "Last-mile apps, driver workflows, dispatch consoles, and proof of delivery." },
  { name: "Food & On-demand", icon: Activity, text: "High-volume ordering, delivery orchestration, offer engines, and customer retention." },
  { name: "Enterprise Operations", icon: Factory, text: "ERP extensions, workflow systems, internal platforms, and executive dashboards." }
];

export const caseStudies = [
  {
    title: "OTA booking infrastructure",
    client: "FirstTrip and travel ecosystem",
    result: "Built scalable travel workflows across search, booking, supplier data, and customer operations.",
    tags: ["OTA", "Travel", "Platform engineering"]
  },
  {
    title: "Commerce operations platform",
    client: "Cartup-style enterprise marketplace",
    result: "Improved order, catalog, fulfillment, and analytics experiences for fast-moving retail operations.",
    tags: ["Ecommerce", "Fulfillment", "Dashboards"]
  },
  {
    title: "Delivery and dispatch systems",
    client: "Logistics and on-demand operators",
    result: "Enabled routing, delivery proof, driver workflows, notifications, and operational visibility.",
    tags: ["Logistics", "Courier", "Mobile apps"]
  }
];

export const processSteps = [
  { title: "Discover", text: "Map business goals, operational constraints, users, systems, data, and measurable outcomes." },
  { title: "Architect", text: "Define product architecture, delivery roadmap, security posture, integrations, and data flow." },
  { title: "Build", text: "Ship modular features with design systems, automated checks, sprint demos, and release discipline." },
  { title: "Scale", text: "Optimize performance, reliability, analytics, conversion funnels, and long-term product governance." }
];

export const testimonials = [
  {
    quote: "Technonext blends strategic product thinking with the engineering depth needed for mission-critical platforms.",
    name: "Enterprise Product Lead",
    role: "Logistics technology client"
  },
  {
    quote: "Their team understands complex workflows and turns them into clear, scalable software experiences.",
    name: "Operations Director",
    role: "Travel and commerce ecosystem"
  },
  {
    quote: "The collaboration model felt structured, transparent, and capable of supporting long-term platform growth.",
    name: "Technology Partner",
    role: "Digital transformation program"
  }
];

export const blogPosts = [
  {
    slug: "logistics-software-modernization-roadmap",
    title: "A practical roadmap for logistics software modernization",
    excerpt: "How freight and supply chain teams can move from fragmented tools to a scalable operations platform.",
    category: "Logistics Technology",
    date: "2026-05-01",
    readTime: "6 min read"
  },
  {
    slug: "freight-visibility-platform-features",
    title: "What enterprise freight visibility platforms need in 2026",
    excerpt: "The core modules, data contracts, alerts, and dashboards that make shipment visibility useful.",
    category: "Freight Technology",
    date: "2026-04-18",
    readTime: "5 min read"
  },
  {
    slug: "ai-in-supply-chain-operations",
    title: "Where AI creates real value in supply chain operations",
    excerpt: "Forecasting, exception handling, document automation, and workflow intelligence without the hype.",
    category: "AI & Automation",
    date: "2026-03-29",
    readTime: "7 min read"
  }
];

export const jobs = [
  "Senior Full-stack Engineer",
  "QA Automation Engineer",
  "Product Designer",
  "DevOps Engineer",
  "Business Analyst",
  "AI/ML Engineer"
];

export const seoKeywords = [
  "logistics software development company",
  "freight technology solutions",
  "supply chain software development",
  "custom ERP Bangladesh",
  "courier management software",
  "enterprise software development Bangladesh"
];

export const megaMenu = [
  {
    label: "Core Services",
    href: "/services",
    items: services.slice(0, 4).map((item) => ({ label: item.title, href: `/services#${item.slug}` }))
  },
  {
    label: "Solutions",
    href: "/logistics-solutions",
    items: [
      { label: "Logistics Solutions", href: "/logistics-solutions" },
      { label: "Software Development", href: "/software-development" },
      { label: "Freight Technology", href: "/freight-technology" },
      { label: "Industries", href: "/industries" }
    ]
  }
];

export const designSystem = [
  { label: "Brand colors", value: "Deep blue, orange, white, light gray" },
  { label: "UI language", value: "Enterprise SaaS, data dashboards, operational clarity" },
  { label: "Motion", value: "Subtle reveals, route tracing, hover elevation, reduced-motion support" },
  { label: "Accessibility", value: "WCAG 2.2 AA, semantic structure, visible focus states" }
];

export const schemaServices = services.map((service) => service.title);

export const iconSet = {
  BarChart3,
  Boxes,
  Cpu,
  DatabaseZap,
  SearchCheck,
  ShieldCheck,
  Sparkles,
  TestTube2,
  Workflow,
  Building2
};
