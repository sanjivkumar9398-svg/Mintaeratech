/**
 * ─────────────────────────────────────────────────────────────
 *  MINTAERA — ALL WEBSITE TEXT LIVES IN THIS FILE
 * ─────────────────────────────────────────────────────────────
 *  Edit anything here and the site updates.
 *  Anything inside [square brackets] or shown as "XX" is a
 *  PLACEHOLDER — replace it with your real details before going live.
 */

export const site = {
  name: "Mintaera Technologies",
  tagline: "Business Growth. Sales Strategy. Revenue Acceleration.",
  email: "business@mintaeratech.com",
  phone: "", // add a phone number here to show it in the contact section
  address: "115/116 Ajmer Road, Parshvanth Colony, Jaipur, RJ 302019, India",
  addressShort: "115/116 Ajmer Road, Parshvanth Colony, Jaipur, RJ 302019, India", // footer
  legalName: "Mintaera Consulting LLP",
  // Every "Book a Discovery Call" button goes to the contact form.
  contactUrl: "/contact/#contact-form",
  bookingUrl: "/contact/#contact-form", // (old name, removed in the next commit)
  socials: {
    linkedin: "https://www.linkedin.com/company/mintaera-tech/",
    x: "https://x.com/mintaeratech",
    instagram: "https://www.instagram.com/mintaeratech",
  },
};

// Services mega menu (header). Edit titles/descriptions here.
export const megaServices = [
  {
    group: "Engineering",
    blurb: "Software engineered to grow with you: web, mobile, cloud and beyond.",
    items: [
      { title: "Custom Software", desc: "Bespoke platforms shaped around the way your business actually works.", icon: "code" },
      { title: "Web Applications", desc: "Fast, secure web apps your customers and teams enjoy using.", icon: "globe" },
      { title: "Mobile Apps", desc: "iOS and Android apps built for performance and retention.", icon: "smartphone" },
      { title: "Cloud & DevOps", desc: "Resilient cloud setups on AWS, GCP or Azure with automated delivery.", icon: "cloud" },
      { title: "Cloud Migration", desc: "Move legacy systems to the cloud with minimal risk and downtime.", icon: "cloudUpload" },
      { title: "MVP Development", desc: "Test your idea with a working product before you commit to a full build.", icon: "flask" },
    ],
  },
  {
    group: "Data & AI",
    blurb: "Turn data into decisions and repetitive work into automation.",
    items: [
      { title: "AI & Machine Learning", desc: "Predictive models that forecast, score and recommend.", icon: "brain" },
      { title: "Generative AI", desc: "Practical GenAI features built on your own content and data.", icon: "sparkles" },
      { title: "AI Agents & Chatbots", desc: "Assistants that answer, act and hand off to humans when needed.", icon: "bot" },
      { title: "Intelligent Automation", desc: "Remove manual steps from operations, finance and support.", icon: "workflow" },
      { title: "Data Engineering", desc: "Reliable pipelines that bring every source into one place.", icon: "database" },
      { title: "Analytics & BI", desc: "Dashboards leaders trust, with the numbers that drive revenue.", icon: "chart" },
    ],
  },
  {
    group: "Consulting & Teams",
    blurb: "Senior expertise on demand, to plan the work or to do it with you.",
    items: [
      { title: "Technology Consulting", desc: "Clear technical direction, roadmaps and architecture reviews.", icon: "compass" },
      { title: "Product Strategy", desc: "Shape what to build next, and why, from real customer insight.", icon: "target" },
      { title: "Dedicated Teams", desc: "A full, self-managed team that ships under your goals.", icon: "users" },
      { title: "Staff Augmentation", desc: "Senior engineers who slot into your team within days.", icon: "userPlus" },
    ],
  },
  {
    group: "Optimization",
    blurb: "Make what you already have faster, safer and cheaper to run.",
    items: [
      { title: "Legacy Modernization", desc: "Refactor or re-platform ageing systems without disrupting business.", icon: "refresh" },
      { title: "Performance Tuning", desc: "Find and fix the bottlenecks slowing your product down.", icon: "gauge" },
      { title: "Cloud Cost Optimization", desc: "Cut your cloud bill without cutting reliability.", icon: "piggy" },
      { title: "QA & Testing", desc: "Automated and manual testing that catches issues before users do.", icon: "check" },
      { title: "Software Audit", desc: "An honest assessment of code quality, security and risk.", icon: "search" },
      { title: "Support & Maintenance", desc: "Monitoring, updates and fixes that keep everything running.", icon: "wrench" },
    ],
  },
];

export const megaIndustries = [
  { title: "Fintech", desc: "Payments, lending and compliance-ready platforms.", icon: "landmark" },
  { title: "Insurance", desc: "Claims, underwriting and customer portals.", icon: "shield" },
  { title: "Healthcare", desc: "Patient apps and secure health data systems.", icon: "heart" },
  { title: "Retail & eCommerce", desc: "Storefronts, personalisation and forecasting.", icon: "bag" },
  { title: "Manufacturing", desc: "Connected factories and predictive maintenance.", icon: "factory" },
  { title: "Logistics", desc: "Tracking, routing and warehouse systems.", icon: "truck" },
  { title: "Real Estate", desc: "Listings, CRM and property analytics.", icon: "building" },
];

export const nav = {
  services: megaServices.map((g) => ({ group: g.group, items: g.items.map((i) => i.title) })),
  industries: megaIndustries.map((i) => i.title),
  company: ["About Us", "Careers", "Our Process", "Contact"],
  resources: ["Insights", "Case Studies", "Guides", "FAQs"],
};

export const hero = {
  badge: "Technology-Driven Growth Consultants",
  line1: "Your team and your AI,",
  line2: "sorted.",
  body:
    "We build the software, data systems and teams that move the numbers that matter. For companies that need it done right the first time: on schedule, on budget and built to scale.",
  primaryCta: "Book a Discovery Call",
  secondaryCta: "See Our Work",
};

// Figures from mintaeratech.com
export const stats = [
  { value: "250+", label: "Projects delivered" },
  { value: "50+", label: "Technology professionals" },
  { value: "Top 1%", label: "Talent, handpicked" },
  { value: "24/7", label: "Global delivery & support" },
];

// Clients (from mintaera.com). To show a logo instead of the name,
// put the image in /public/clients/ and set `logo`, e.g. logo: "/clients/celebal.png"
export const clients: { name: string; logo?: string }[] = [
  { name: "Celebal Technologies" },
  { name: "InfoObjects" },
  { name: "To The New" },
  { name: "Infosys" },
  { name: "NES" },
];

export const audience = {
  eyebrow: "Who we work with",
  title: "You’re here because",
  titleAccent: "something is at stake.",
  side: "We partner with growing companies where the technology decision really matters. Not everyone, just the right fit.",
  items: [
    {
      title: "Your last vendor let you down",
      body: "Deadlines slipped, scope kept growing, or the team vanished after launch. You need a partner who answers for outcomes, not just deliverables.",
    },
    {
      title: "The stakes are too high to get it wrong",
      body: "Compliance exposure. Customer-facing products. Systems your revenue runs on. It has to be built right the first time.",
    },
    {
      title: "Your team needs reinforcement",
      body: "The roadmap is clear, but the headcount or depth of expertise isn’t there. You need senior people who own results, not just tickets.",
    },
  ],
};

export const services = {
  eyebrow: "How we help",
  title: "Four disciplines.",
  titleAccent: "One standard of delivery.",
  // pills under each row come from megaServices (same group name)
  items: [
    {
      title: "Data & Artificial Intelligence",
      group: "Data & AI",
      body: "Your AI plans stalled because the data wasn’t ready, the model never left the pilot, or nobody could explain the results. We build the data foundations first, then ship AI that runs in production and pays for itself.",
    },
    {
      title: "Engineering",
      group: "Engineering",
      body: "Your last build ran late, came in over budget, or turned into code no one wants to touch. We design and ship software that’s clean, documented and ready to scale, with working demos at every step, so there are no surprises at launch.",
    },
    {
      title: "Consulting & Teams",
      group: "Consulting & Teams",
      body: "Your roadmap is clear but your team can’t get to it. The headcount isn’t there or the right skills are missing. We give you senior advice when you need direction, and senior people when you need hands.",
    },
    {
      title: "Optimization",
      group: "Optimization",
      body: "Your system works, until it doesn’t. Slow pages, surprise outages, rising cloud bills and releases that take a week. We find the bottlenecks, fix them, and leave you with a platform that’s faster and cheaper to run.",
    },
  ],
};

// Case studies live in content/caseStudies.ts
export { caseStudies } from "./caseStudies";

// Client testimonials (from mintaeratech.com)
export const testimonials: { quote: string; name: string; role: string; tag: string }[] = [
  {
    quote:
      "Mintaera helped us modernize several critical business processes across our manufacturing operations. Their team delivered a reliable solution that improved visibility, streamlined workflows, and supported our growth objectives.",
    name: "Operations Director",
    role: "Manufacturing Company",
    tag: "Process Modernization",
  },
  {
    quote:
      "We partnered with Mintaera to modernize our legacy systems, and the results exceeded our expectations. The transition was smooth, well-planned, and completed with minimal disruption to our operations.",
    name: "IT Director",
    role: "Enterprise Organization",
    tag: "Legacy Modernization",
  },
  {
    quote:
      "The Mintaera team quickly understood our requirements and provided skilled technology professionals who integrated seamlessly with our internal team. Their responsiveness and quality of talent exceeded our expectations.",
    name: "Director of Engineering",
    role: "Technology Services Firm",
    tag: "Staff Augmentation",
  },
];

export const process = {
  eyebrow: "Our process",
  title: "Clear steps.",
  titleAccent: "No surprises.",
  steps: [
    { title: "Discovery Call", body: "A focused conversation about your goals, constraints and what success looks like.", time: "Week 0" },
    { title: "Scoping & Plan", body: "A written plan with milestones, costs and the risks we see, before any commitment.", time: "Week 1–2" },
    { title: "Iterative Build", body: "Short sprints with working demos you can click, test and steer every step of the way.", time: "Ongoing" },
    { title: "Launch & Grow", body: "A smooth go-live, then monitoring, support and improvements that keep results climbing.", time: "Launch +" },
  ],
};

export const why = {
  eyebrow: "Why Mintaera",
  title: "A partner that’s accountable",
  titleAccent: "for outcomes.",
  items: [
    { title: "Talk to builders, not middlemen", body: "You work directly with the senior people doing the work. No layers of account managers." },
    { title: "You own everything from day one", body: "Code, data, designs and documentation belong to you. No lock-in, no hostage situations." },
    { title: "Progress you can see", body: "Working demos every sprint, so you always know exactly where the project stands." },
    { title: "Honest scoping", body: "Our estimates include the risks and trade-offs, so budgets hold and decisions stay informed." },
  ],
};

export const industries = [
  { name: "Fintech", tags: ["Payments", "Lending", "Compliance", "Fraud detection"] },
  { name: "Insurance", tags: ["Claims automation", "Underwriting", "Policy admin", "Customer portals"] },
  { name: "Healthcare", tags: ["Patient apps", "Interoperability", "Data privacy", "Telehealth"] },
  { name: "Retail & eCommerce", tags: ["Storefronts", "Personalisation", "Inventory", "Forecasting"] },
  { name: "Manufacturing", tags: ["IoT", "Predictive maintenance", "MES integration", "Dashboards"] },
  { name: "Logistics", tags: ["Route optimisation", "Tracking", "Warehouse systems", "Fleet ops"] },
  { name: "Real Estate", tags: ["Listings platforms", "CRM", "Property analytics", "Tenant apps"] },
];


// Articles live in content/insights.ts
import { articles } from "./insights";
export const insights = { featured: articles[0], more: articles.slice(1, 5) };

export const contact = {
  eyebrow: "Get in touch",
  title: "Let’s talk about",
  titleAccent: "what you’re building.",
  body: "Tell us where you are and where you want to go. We’ll reply within one business day with honest next steps.",
  // Quote shown under the contact details (from mintaeratech.com)
  testimonial: {
    quote: "Their responsiveness and quality of talent exceeded our expectations.",
    name: "Director of Engineering",
    role: "Technology Services Firm",
  },
};

export const footer = {
  blurb: "Growth partner for companies that choose to lead. Software, data & AI and expert teams that turn potential into revenue.",
  newsletter: "Growth and technology insights for business leaders. Monthly.",
};
