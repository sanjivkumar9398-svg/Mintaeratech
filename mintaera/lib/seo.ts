import type { Metadata } from "next";
import { site } from "@/content/site";

/**
 * SEO + GEO (generative engine optimization) helpers.
 *
 * SITE_URL: set NEXT_PUBLIC_SITE_URL in Vercel when you connect your own domain
 * (e.g. https://www.mintaeratech.com). Canonical links, the sitemap, robots.txt and
 * structured data all use it.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://mintaeratech.vercel.app").replace(/\/$/, "");
export const BRAND = "Mintaera Technologies";
export const SHORT = "Mintaera";
export const OG_IMAGE = "/og-image.png";

export const abs = (path = "/") => SITE_URL + (path.startsWith("/") ? path : `/${path}`);

/** Keywords used across the whole site (brand + core offer + location). */
export const baseKeywords = [
  "Mintaera",
  "Mintaera Technologies",
  "Mintaera Tech",
  "software development company",
  "AI development company",
  "staff augmentation services",
  "IT consulting company",
  "data and AI consulting",
  "software development company in Jaipur",
  "IT company in Jaipur",
  "offshore development center India",
  "hire dedicated developers India",
];

/** Search phrases per service page (title keyword first). */
export const serviceSeo: Record<string, { title: string; description: string; keywords: string[] }> = {
  "custom-software": {
    title: "Custom Software Development Company",
    description: "Custom software development services from Mintaera: secure, scalable business applications built in fixed-scope sprints by senior engineers. India-based, delivering worldwide.",
    keywords: ["custom software development", "custom software development company", "bespoke software development", "enterprise software development", "software development services India"],
  },
  "web-applications": {
    title: "Web Application Development Services",
    description: "Web application development with React, Next.js and Node.js. Fast, secure web apps, portals and SaaS platforms built by Mintaera's senior full-stack engineers.",
    keywords: ["web application development", "web app development company", "React development services", "Next.js development company", "SaaS development company", "full-stack development services"],
  },
  "mobile-apps": {
    title: "Mobile App Development Company",
    description: "iOS and Android mobile app development, native and cross-platform (React Native, Flutter). Mintaera designs, builds and supports apps your customers use daily.",
    keywords: ["mobile app development company", "iOS app development", "Android app development", "React Native development", "Flutter app development", "mobile app developers India"],
  },
  "cloud-and-devops": {
    title: "Cloud & DevOps Services (AWS, Azure, GCP)",
    description: "Cloud and DevOps services on AWS, Azure and Google Cloud: CI/CD pipelines, infrastructure as code, Kubernetes and monitoring that make releases fast and safe.",
    keywords: ["DevOps services", "cloud consulting services", "AWS consulting", "Azure consulting", "CI/CD pipeline setup", "Kubernetes consulting", "DevOps company India"],
  },
  "cloud-migration": {
    title: "Cloud Migration Services",
    description: "Cloud migration services to AWS, Azure and Google Cloud with zero-downtime cutovers, cost planning and modernization. Move legacy workloads safely with Mintaera.",
    keywords: ["cloud migration services", "AWS migration", "Azure migration", "data center migration", "application migration to cloud"],
  },
  "mvp-development": {
    title: "MVP Development Services for Startups",
    description: "MVP development for startups and new products: launch a working product in weeks, validate with real users and scale on a clean codebase. Fixed-price MVP builds.",
    keywords: ["MVP development", "MVP development company", "startup app development", "product development for startups", "rapid prototyping"],
  },
  "ai-and-machine-learning": {
    title: "AI & Machine Learning Development Services",
    description: "AI and machine learning development: predictive models, computer vision and NLP built on Azure ML, Databricks and Python, taken from proof of concept to production.",
    keywords: ["AI development services", "machine learning development company", "computer vision solutions", "predictive analytics", "AI consulting company India", "ML engineering"],
  },
  "generative-ai": {
    title: "Generative AI Development & Consulting",
    description: "Generative AI development and consulting: LLM apps, RAG search over your documents, copilots and content automation built securely on OpenAI, Azure OpenAI and Claude.",
    keywords: ["generative AI development", "generative AI consulting", "LLM application development", "RAG development", "ChatGPT integration services", "Azure OpenAI consulting"],
  },
  "ai-agents-and-chatbots": {
    title: "AI Agent & Chatbot Development",
    description: "AI agents and chatbots that answer customers, qualify leads and complete tasks in your systems. Custom AI agent development with guardrails, analytics and human handoff.",
    keywords: ["AI agent development", "AI chatbot development", "custom chatbot development", "conversational AI", "WhatsApp chatbot development", "AI customer support automation"],
  },
  "intelligent-automation": {
    title: "Intelligent Automation & AI Workflow Services",
    description: "Intelligent automation services combining AI, RPA and integrations to remove manual work from finance, operations and support. Measurable hours saved in weeks.",
    keywords: ["intelligent automation", "business process automation", "AI workflow automation", "RPA services", "document processing automation"],
  },
  "data-engineering": {
    title: "Data Engineering Services (Azure, Databricks)",
    description: "Data engineering services on Azure Data Factory, Databricks, Snowflake and SQL: reliable pipelines, data lakes and warehouses that give every team one source of truth.",
    keywords: ["data engineering services", "Azure data engineering", "Databricks consulting", "data warehouse development", "ETL pipeline development", "data lake implementation"],
  },
  "analytics-and-bi": {
    title: "Power BI & Business Intelligence Consulting",
    description: "Power BI consulting and business intelligence services: interactive dashboards, data models and self-service reporting that cut reporting effort by up to 50%.",
    keywords: ["Power BI consulting", "business intelligence services", "Power BI dashboard development", "data analytics services", "BI consulting company India", "Tableau to Power BI migration"],
  },
  "technology-consulting": {
    title: "Technology Consulting & IT Strategy",
    description: "Technology consulting and IT strategy for growing companies: architecture reviews, roadmaps, vendor selection and fractional CTO support from experienced engineers.",
    keywords: ["technology consulting", "IT consulting services", "IT strategy consulting", "fractional CTO", "software architecture consulting", "digital transformation consulting"],
  },
  "product-strategy": {
    title: "Product Strategy & Discovery Services",
    description: "Product strategy and discovery: user research, roadmaps and prioritisation that turn ideas into products customers pay for. Workshops and ongoing product leadership.",
    keywords: ["product strategy consulting", "product discovery", "product roadmap", "product management services", "UX research"],
  },
  "dedicated-teams": {
    title: "Dedicated Development Teams",
    description: "Dedicated development teams of vetted engineers, QA and designers who work only on your product. Scale up or down monthly with Mintaera's offshore development center in India.",
    keywords: ["dedicated development team", "dedicated software team", "offshore development team", "offshore development center India", "remote development team"],
  },
  "staff-augmentation": {
    title: "IT Staff Augmentation Services",
    description: "IT staff augmentation services: senior developers, data engineers and QA who join your team in days, work in your tools and cost up to 65% less than local hires.",
    keywords: ["IT staff augmentation", "staff augmentation services", "hire remote developers", "hire dedicated developers India", "software developer staffing", "offshore staff augmentation"],
  },
  "legacy-modernization": {
    title: "Legacy Application Modernization Services",
    description: "Legacy application modernization: re-platform, re-architect and migrate old systems to modern, cloud-ready software without disrupting your business.",
    keywords: ["legacy application modernization", "legacy system modernization", "application re-engineering", "monolith to microservices", ".NET modernization"],
  },
  "performance-tuning": {
    title: "Application Performance Optimization",
    description: "Application performance tuning: find and fix slow pages, APIs and database queries so your software is faster, more reliable and cheaper to run.",
    keywords: ["application performance optimization", "performance tuning services", "database performance tuning", "website speed optimization", "API performance"],
  },
  "cloud-cost-optimization": {
    title: "Cloud Cost Optimization Services",
    description: "Cloud cost optimization for AWS, Azure and GCP: rightsizing, reserved capacity, autoscaling and architecture fixes that lower your monthly cloud bill without slowing you down.",
    keywords: ["cloud cost optimization", "AWS cost optimization", "Azure cost optimization", "FinOps consulting", "reduce cloud costs"],
  },
  "qa-and-testing": {
    title: "QA & Software Testing Services",
    description: "QA and software testing services: test automation with Cypress, Playwright and Selenium, plus manual, API and performance testing that cuts regression bugs.",
    keywords: ["software testing services", "QA services", "test automation services", "Cypress testing", "Playwright automation", "QA outsourcing India"],
  },
  "software-audit": {
    title: "Software & Code Audit Services",
    description: "Independent software and code audits: architecture, security, code quality and scalability reviewed by senior engineers, with a clear prioritised fix list.",
    keywords: ["software audit", "code audit services", "code review services", "technical due diligence", "security code review"],
  },
  "support-and-maintenance": {
    title: "Software Support & Maintenance Services",
    description: "Software support and maintenance with SLAs: monitoring, bug fixes, security updates and small enhancements so your applications keep running smoothly.",
    keywords: ["software maintenance services", "application support services", "software support and maintenance", "website maintenance", "managed application services"],
  },
};

/** Shorter, keyword-first search titles for case studies (the on-page headline stays the same). */
export const caseStudySeoTitle: Record<string, string> = {
  "ai-vehicle-damage-detection-insurance": "AI Vehicle Damage Detection for Insurance Claims",
  "business-intelligence-private-bank": "Power BI Business Intelligence for a Bank",
  "azure-power-bi-analytics-chemical-manufacturer": "Azure & Power BI Analytics for Manufacturing",
  "embedded-engineers-hr-tech-saas": "Staff Augmentation Case Study: 2.3x Sprint Velocity",
};

/** Search phrases per industry page. */
export const industrySeo: Record<string, string[]> = {
  fintech: ["fintech software development", "banking software development", "BFSI IT services", "payment software development", "fintech app development"],
  insurance: ["insurance software development", "insurtech solutions", "claims automation AI", "AI damage detection insurance", "insurance analytics"],
  healthcare: ["healthcare software development", "healthtech app development", "HIPAA compliant software", "healthcare data analytics", "telemedicine app development"],
  "retail-and-ecommerce": ["ecommerce development company", "retail software solutions", "ecommerce analytics", "omnichannel retail technology", "Shopify development"],
  manufacturing: ["manufacturing software solutions", "manufacturing analytics", "predictive maintenance AI", "Industry 4.0 solutions", "Power BI for manufacturing"],
  logistics: ["logistics software development", "supply chain analytics", "fleet management software", "route optimization AI", "warehouse management system"],
  "real-estate": ["real estate software development", "proptech solutions", "real estate CRM development", "property management software"],
};

/** Keep meta descriptions within the ~160 characters Google shows. */
export function clampDesc(d: string, max = 158) {
  if (d.length <= max) return d;
  return d.slice(0, max - 1).replace(/[\s,;:.-]+\S*$/, "") + "…";
}

type MetaInput = {
  title: string; // page-specific title (the template adds " | Mintaera")
  description: string;
  path: string; // e.g. "/services/"
  keywords?: string[];
  type?: "website" | "article";
  image?: string;
  absoluteTitle?: boolean; // use the title as-is, without the brand suffix
  publishedTime?: string;
  noindex?: boolean;
};

/** Full metadata for a page: title, description, keywords, canonical, Open Graph, Twitter, robots. */
export function pageMeta(m: MetaInput): Metadata {
  const url = abs(m.path);
  const image = m.image || OG_IMAGE;
  const fullTitle = m.absoluteTitle ? m.title : `${m.title} | ${SHORT}`;
  const description = clampDesc(m.description);
  return {
    title: m.absoluteTitle ? { absolute: m.title } : m.title,
    description,
    keywords: [...(m.keywords ?? []), ...baseKeywords],
    alternates: { canonical: url },
    openGraph: {
      type: m.type ?? "website",
      url,
      siteName: BRAND,
      title: fullTitle,
      description,
      locale: "en_IN",
      images: [{ url: image, width: 1200, height: 630, alt: fullTitle }],
      ...(m.publishedTime ? { publishedTime: m.publishedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      site: "@mintaeratech",
      creator: "@mintaeratech",
      title: fullTitle,
      description,
      images: [image],
    },
    robots: m.noindex ? { index: false, follow: true } : undefined,
  };
}

/* ---------------- Structured data (JSON-LD) ---------------- */

export const ORG_ID = `${SITE_URL}/#organization`;

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "ProfessionalService"],
    "@id": ORG_ID,
    name: BRAND,
    alternateName: ["Mintaera", "Mintaera Tech", "MintaeraTech"],
    url: SITE_URL,
    logo: abs("/android-chrome-512x512.png"),
    image: abs(OG_IMAGE),
    email: site.email,
    description:
      "Mintaera Technologies is a software, data and AI company based in Jaipur, India. It builds custom software, AI and generative AI solutions, data platforms and Power BI analytics, and provides IT staff augmentation and dedicated development teams for companies worldwide.",
    slogan: "Your team and your AI, sorted.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "115/116 Ajmer Road, Parshvanth Colony",
      addressLocality: "Jaipur",
      addressRegion: "Rajasthan",
      postalCode: "302019",
      addressCountry: "IN",
    },
    areaServed: ["India", "United States", "United Kingdom", "Europe", "Middle East", "Australia"],
    knowsAbout: [
      "Custom software development",
      "Artificial intelligence",
      "Generative AI",
      "Machine learning",
      "Computer vision",
      "AI agents and chatbots",
      "Data engineering",
      "Microsoft Azure",
      "Databricks",
      "Power BI",
      "Business intelligence",
      "Cloud migration",
      "DevOps",
      "IT staff augmentation",
      "Dedicated development teams",
      "QA and test automation",
    ],
    sameAs: Object.values(site.socials),
    contactPoint: [
      { "@type": "ContactPoint", contactType: "sales", email: site.email, areaServed: "Worldwide", availableLanguage: ["English", "Hindi"] },
    ],
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: BRAND,
    inLanguage: "en",
    publisher: { "@id": ORG_ID },
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...items].map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: abs(it.path),
    })),
  };
}

export function faqSchema(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

export function serviceSchema(s: { name: string; description: string; path: string; category: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.name,
    serviceType: s.name,
    category: s.category,
    description: s.description,
    url: abs(s.path),
    provider: { "@id": ORG_ID },
    areaServed: { "@type": "Place", name: "Worldwide" },
  };
}

export function articleSchema(a: { title: string; description: string; path: string; date?: string; image?: string; type?: "Article" | "BlogPosting" }) {
  return {
    "@context": "https://schema.org",
    "@type": a.type ?? "BlogPosting",
    headline: a.title,
    description: a.description,
    url: abs(a.path),
    mainEntityOfPage: abs(a.path),
    image: abs(a.image || OG_IMAGE),
    ...(a.date ? { datePublished: a.date, dateModified: a.date } : {}),
    author: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
  };
}

export function personSchema(p: { name: string; jobTitle: string; image?: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: p.name,
    jobTitle: p.jobTitle,
    ...(p.image ? { image: abs(p.image) } : {}),
    affiliation: { "@id": ORG_ID },
  };
}

/** "Dec 2026" → "2026-12-01" (for structured data). */
export function isoDate(d: string) {
  const m = /([A-Za-z]{3})[a-z]*\s+(\d{4})/.exec(d);
  if (!m) return undefined;
  const mon = ["jan","feb","mar","apr","may","jun","jul","aug","sep","oct","nov","dec"].indexOf(m[1].toLowerCase()) + 1;
  return mon ? `${m[2]}-${String(mon).padStart(2, "0")}-01` : undefined;
}
