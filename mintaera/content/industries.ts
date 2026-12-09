/**
 * INDUSTRY PAGES — one entry per industry (URL: /industries/<slug>).
 */
import { slugify } from "./services";

type Item = { t: string; d: string };
export type IndustryDetail = {
  name: string;
  headline: string;
  accent: string;
  intro: string;
  offers: Item[];
  whyTitle: string;
  why: Item[];
  solutions: Item[];
  useCases: Item[];
  stack: string[];
  faqs: { q: string; a: string }[];
};

export const industryDetails: IndustryDetail[] = [
  {
    name: "Fintech",
    headline: "Financial technology built to regulatory grade,",
    accent: "not retrofitted after.",
    intro: "Payments, lending and banking platforms where security, uptime and compliance are designed in from the first line of code.",
    offers: [
      { t: "Payment Platforms", d: "Secure payment processing, wallets and reconciliation." },
      { t: "Digital Banking", d: "Onboarding, accounts and mobile banking experiences." },
      { t: "Lending Platforms", d: "Loan origination, decisioning and servicing workflows." },
      { t: "Fraud Detection", d: "Real-time risk scoring and transaction monitoring." },
      { t: "KYC & Compliance", d: "Identity checks, AML screening and audit trails." },
      { t: "Open Banking & APIs", d: "Secure APIs and integrations with banking partners." },
    ],
    whyTitle: "Financial systems are unforgiving. We build like they are.",
    why: [
      { t: "Compliance before code", d: "Regulatory requirements mapped into the architecture up front." },
      { t: "High-volume ready", d: "Event-driven systems built for spikes in transactions." },
      { t: "Security first", d: "Encryption, access controls and audit logs everywhere." },
      { t: "Engineers who know finance", d: "Direct access to people who understand financial risk." },
    ],
    solutions: [
      { t: "Digital Banking Platform", d: "Customer onboarding, accounts, cards and notifications." },
      { t: "Real-time Fraud Engine", d: "Streaming risk scores with case management for analysts." },
      { t: "Payment Orchestration", d: "Route payments across providers for cost and reliability." },
      { t: "Automated Reconciliation", d: "Match transactions across ledgers and banks daily." },
    ],
    useCases: [
      { t: "Faster customer onboarding", d: "Digital KYC that cuts sign-up time from days to minutes." },
      { t: "Fewer false fraud alerts", d: "Smarter models that let analysts focus on real risk." },
      { t: "Automated finance ops", d: "Reconciliation and reporting without spreadsheets." },
    ],
    stack: ["AWS", "GCP", "Kafka", "PostgreSQL", "Node.js", "Python", "React", "Kubernetes", "Stripe", "Plaid"],
    faqs: [
      { q: "Can you build PCI DSS-ready systems?", a: "Yes. We design payment systems to meet PCI DSS requirements and support you through audits." },
      { q: "Do you build KYC and AML workflows?", a: "Yes, including identity verification, sanctions screening and ongoing monitoring." },
      { q: "How do you handle high transaction volumes?", a: "With event-driven architecture, horizontal scaling and load testing before launch." },
      { q: "Can you integrate with banks and payment providers?", a: "Yes. We work with open banking APIs and major payment providers." },
    ],
  },
  {
    name: "Insurance",
    headline: "Insurance technology that speeds up claims,",
    accent: "sales and service.",
    intro: "From quoting to claims, we help carriers, brokers and MGAs replace manual work with fast, automated and customer-friendly systems.",
    offers: [
      { t: "Claims Automation", d: "Faster first notice of loss, triage and settlement." },
      { t: "Underwriting Tools", d: "Data-driven risk assessment and pricing workflows." },
      { t: "Policy Administration", d: "Modern policy, billing and renewals management." },
      { t: "Customer Portals", d: "Self-service policies, documents and claims tracking." },
      { t: "Agent & Broker Tools", d: "Quoting, CRM and training tools for sales teams." },
      { t: "AI Document Processing", d: "Read and extract data from forms, photos and reports." },
    ],
    whyTitle: "Insurance runs on trust. Your technology should too.",
    why: [
      { t: "Regulation-aware delivery", d: "Compliance, data privacy and audit trails built in." },
      { t: "Legacy-friendly", d: "We connect modern tools to existing core systems safely." },
      { t: "AI that’s explainable", d: "Clear reasons behind every automated decision." },
      { t: "Faster time to value", d: "Phased releases that show results early." },
    ],
    solutions: [
      { t: "Claims Triage Platform", d: "AI routes simple claims straight through and flags complex ones." },
      { t: "Policyholder Portal", d: "Self-service for documents, payments and claims." },
      { t: "Agent Training Simulator", d: "AI roleplay calls that prepare new agents faster." },
      { t: "Underwriting Workbench", d: "One view of risk data, rules and decisions." },
    ],
    useCases: [
      { t: "Same-day claims", d: "Straight-through processing for simple claims." },
      { t: "Lower contact volumes", d: "Self-service that answers common questions." },
      { t: "Faster agent ramp-up", d: "AI training that builds confidence before live calls." },
    ],
    stack: ["Azure", "AWS", "Python", ".NET", "React", "OpenAI", "Guidewire APIs", "Power BI", "PostgreSQL"],
    faqs: [
      { q: "Can you work with our existing core system?", a: "Yes. We integrate through APIs or build connectors so new tools work alongside your current platform." },
      { q: "How do you keep AI decisions compliant?", a: "We log inputs and outputs, keep humans in the loop for key decisions, and make reasoning explainable." },
      { q: "Do you build for brokers and MGAs too?", a: "Yes. We build quoting, CRM and portal tools for carriers, brokers and MGAs." },
      { q: "How quickly can we see results?", a: "Most clients see a first release within 8 to 12 weeks." },
    ],
  },
  {
    name: "Healthcare",
    headline: "Healthcare software that puts patients first",
    accent: "and keeps data safe.",
    intro: "We build secure patient apps, clinical tools and data platforms that improve care while meeting strict privacy requirements.",
    offers: [
      { t: "Patient Apps", d: "Booking, reminders, records and messaging for patients." },
      { t: "Telehealth Platforms", d: "Secure video visits with scheduling and payments." },
      { t: "Clinical Workflows", d: "Digital forms, care plans and staff coordination." },
      { t: "Health Data Platforms", d: "Unified records from labs, devices and systems." },
      { t: "Interoperability", d: "HL7 and FHIR integrations with existing systems." },
      { t: "AI for Healthcare", d: "Document summarisation, triage support and forecasting." },
    ],
    whyTitle: "In healthcare, reliability and privacy are not optional.",
    why: [
      { t: "Privacy by design", d: "Encryption, consent and access controls from the start." },
      { t: "Standards-based", d: "FHIR and HL7 integrations that work with existing systems." },
      { t: "Clinician-friendly UX", d: "Tools designed with the people who use them every day." },
      { t: "Always available", d: "Resilient systems with 24/7 monitoring and support." },
    ],
    solutions: [
      { t: "Patient Engagement App", d: "Appointments, reminders and secure messaging." },
      { t: "Telehealth Suite", d: "Video consults with notes, prescriptions and billing." },
      { t: "Clinical Data Hub", d: "One view of patient data across systems." },
      { t: "Operational Forecasting", d: "Predict demand for beds, staff and supplies." },
    ],
    useCases: [
      { t: "Fewer missed appointments", d: "Automated reminders and easy rescheduling." },
      { t: "Less admin for clinicians", d: "AI summaries and digital forms." },
      { t: "Better capacity planning", d: "Forecasts that guide staffing decisions." },
    ],
    stack: ["AWS", "Azure", "FHIR", "HL7", "React Native", "Node.js", "Python", "PostgreSQL", "Twilio"],
    faqs: [
      { q: "Do you build HIPAA- and GDPR-ready systems?", a: "Yes. We design for privacy regulations with encryption, consent management and audit logs." },
      { q: "Can you integrate with EHR systems?", a: "Yes, using FHIR and HL7 standards and vendor APIs." },
      { q: "Do you build patient-facing mobile apps?", a: "Yes, for iOS and Android with accessibility in mind." },
      { q: "How do you handle sensitive data?", a: "Minimal data collection, strong encryption and strict access controls." },
    ],
  },
  {
    name: "Retail & eCommerce",
    headline: "Retail technology that turns browsers",
    accent: "into loyal customers.",
    intro: "Storefronts, personalisation and inventory systems that lift conversion, recover lost revenue and keep shelves stocked.",
    offers: [
      { t: "eCommerce Platforms", d: "Fast, headless storefronts and checkout flows." },
      { t: "Personalisation", d: "Recommendations and offers tailored to each shopper." },
      { t: "Cart Recovery", d: "Smart follow-ups that win back abandoned revenue." },
      { t: "Inventory & Forecasting", d: "Predict demand and avoid stock-outs." },
      { t: "Omnichannel Systems", d: "Connect online, in-store and marketplace sales." },
      { t: "Loyalty & CRM", d: "Programmes and data that bring customers back." },
    ],
    whyTitle: "Retail moves fast. Your technology should keep up.",
    why: [
      { t: "Conversion-focused", d: "Every feature tied to revenue and retention." },
      { t: "Peak-ready", d: "Load-tested for sales events and seasonal spikes." },
      { t: "Data-driven", d: "Analytics that show what drives sales." },
      { t: "Fast iteration", d: "Weekly releases and A/B testing built in." },
    ],
    solutions: [
      { t: "Headless Commerce Stack", d: "Fast storefronts with flexible back-end services." },
      { t: "Recommendation Engine", d: "Personalised products across web, app and email." },
      { t: "Cart Recovery Automation", d: "Multi-channel follow-ups timed to shopper behaviour." },
      { t: "Demand Forecasting", d: "Store and SKU-level forecasts for buying teams." },
    ],
    useCases: [
      { t: "Higher conversion", d: "Faster pages and personalised journeys." },
      { t: "Recovered revenue", d: "Automated, well-timed cart follow-ups." },
      { t: "Fewer stock-outs", d: "Better forecasts and replenishment." },
    ],
    stack: ["Shopify", "Next.js", "Node.js", "Python", "BigQuery", "Klaviyo", "Algolia", "AWS", "Stripe"],
    faqs: [
      { q: "Do you work with Shopify and other platforms?", a: "Yes. We build on Shopify, headless commerce platforms and fully custom stacks." },
      { q: "Can you improve our site speed?", a: "Yes. We audit and optimise performance, often with big gains in conversion." },
      { q: "How do you personalise without breaking privacy rules?", a: "We use consented, first-party data and follow privacy regulations." },
      { q: "Can you handle peak sales events?", a: "Yes. We load-test and scale infrastructure ahead of peak periods." },
    ],
  },
  {
    name: "Manufacturing",
    headline: "Smarter factories with connected data",
    accent: "and predictive insight.",
    intro: "We connect machines, people and systems so manufacturers can reduce downtime, improve quality and plan with confidence.",
    offers: [
      { t: "IoT & Machine Data", d: "Collect and stream data from equipment on the floor." },
      { t: "Predictive Maintenance", d: "Spot failures before they stop production." },
      { t: "Production Dashboards", d: "Live OEE, output and quality views." },
      { t: "Quality Inspection", d: "Computer vision that catches defects early." },
      { t: "MES & ERP Integration", d: "Connect shop-floor and business systems." },
      { t: "Supply Planning", d: "Forecasting and scheduling tools for planners." },
    ],
    whyTitle: "Downtime is expensive. We build to prevent it.",
    why: [
      { t: "OT-aware engineers", d: "We understand PLCs, sensors and plant networks." },
      { t: "Edge to cloud", d: "Reliable data flow from machines to dashboards." },
      { t: "Practical AI", d: "Models trained on your real machine data." },
      { t: "Phased rollout", d: "Prove value on one line before scaling." },
    ],
    solutions: [
      { t: "Connected Factory Platform", d: "Machine data, alerts and dashboards in one place." },
      { t: "Predictive Maintenance Engine", d: "Failure predictions with maintenance scheduling." },
      { t: "Vision Quality Control", d: "Camera-based defect detection on the line." },
      { t: "Planning Copilot", d: "AI assistance for production scheduling." },
    ],
    useCases: [
      { t: "Less unplanned downtime", d: "Fix equipment before it fails." },
      { t: "Better quality", d: "Catch defects earlier and reduce scrap." },
      { t: "Live visibility", d: "Real-time performance across plants." },
    ],
    stack: ["Azure IoT", "AWS IoT", "MQTT", "Python", "TimescaleDB", "Grafana", "Power BI", "Kubernetes", "OpenCV"],
    faqs: [
      { q: "Can you connect older machines?", a: "Yes. We use gateways and retrofit sensors to collect data from legacy equipment." },
      { q: "Do we need to replace our MES or ERP?", a: "No. We integrate with your existing systems." },
      { q: "How accurate is predictive maintenance?", a: "Accuracy depends on your data; we prove it on one line before scaling." },
      { q: "Is our plant data secure?", a: "Yes. We use segmented networks, encryption and strict access controls." },
    ],
  },
  {
    name: "Logistics",
    headline: "Logistics technology that keeps",
    accent: "every shipment moving.",
    intro: "Tracking, routing and warehouse systems that cut costs, improve delivery times and give customers real-time visibility.",
    offers: [
      { t: "Shipment Tracking", d: "Real-time visibility for teams and customers." },
      { t: "Route Optimisation", d: "Smarter routes that save fuel and time." },
      { t: "Warehouse Systems", d: "Receiving, picking and stock control tools." },
      { t: "Carrier Integrations", d: "Rates, bookings and labels across carriers." },
      { t: "Fleet Management", d: "Vehicle, driver and maintenance tracking." },
      { t: "Logistics Analytics", d: "Cost, performance and SLA dashboards." },
    ],
    whyTitle: "Every delay costs money. We build for speed and reliability.",
    why: [
      { t: "Integration experts", d: "We connect carriers, WMS, TMS and ERP systems." },
      { t: "Real-time by default", d: "Event-driven systems for live tracking." },
      { t: "Optimisation know-how", d: "Algorithms that cut miles and costs." },
      { t: "Built for scale", d: "Handles peak volumes without slowing down." },
    ],
    solutions: [
      { t: "Visibility Platform", d: "Track every shipment across carriers in one view." },
      { t: "Rate Selection Engine", d: "Automatically pick the best carrier for each shipment." },
      { t: "Route Planner", d: "Daily route optimisation for delivery fleets." },
      { t: "Warehouse App", d: "Mobile scanning and picking for warehouse teams." },
    ],
    useCases: [
      { t: "Lower freight costs", d: "Automated carrier and rate selection." },
      { t: "Fewer 'where is my order' calls", d: "Proactive tracking updates." },
      { t: "Faster fulfilment", d: "Optimised picking and packing." },
    ],
    stack: ["AWS", "GCP", "Kafka", "Node.js", "Python", "Google Maps", "PostgreSQL", "React", "Flutter"],
    faqs: [
      { q: "Can you integrate with our carriers?", a: "Yes. We work with carrier APIs and aggregators for rates, bookings and tracking." },
      { q: "Do you build driver and warehouse apps?", a: "Yes, mobile apps that work offline and sync when connected." },
      { q: "Can you optimise our routes?", a: "Yes. We build routing that accounts for time windows, capacity and traffic." },
      { q: "Will it work with our WMS or ERP?", a: "Yes. We integrate rather than replace where possible." },
    ],
  },
  {
    name: "Real Estate",
    headline: "Real estate platforms that close deals",
    accent: "faster.",
    intro: "Listings, CRM and property management tools that help agencies, developers and landlords work smarter and serve clients better.",
    offers: [
      { t: "Listing Platforms", d: "Fast, searchable property listings and maps." },
      { t: "Real Estate CRM", d: "Leads, viewings and deals in one pipeline." },
      { t: "Property Management", d: "Rent, maintenance and tenant communication." },
      { t: "Tenant Apps", d: "Self-service payments, requests and documents." },
      { t: "Property Analytics", d: "Pricing, occupancy and portfolio insight." },
      { t: "AI Lead Assistants", d: "Respond to enquiries and book viewings 24/7." },
    ],
    whyTitle: "Property moves on speed and trust. So do we.",
    why: [
      { t: "Lead-to-close focus", d: "Tools that shorten the path from enquiry to deal." },
      { t: "Map & search expertise", d: "Fast geo-search and rich listing experiences." },
      { t: "Integration-ready", d: "Connect portals, payments and accounting tools." },
      { t: "Mobile-first", d: "Built for agents and tenants on the move." },
    ],
    solutions: [
      { t: "Listings Portal", d: "Search, maps, alerts and enquiry management." },
      { t: "Agency CRM", d: "Lead capture, follow-ups and deal tracking." },
      { t: "Tenant Experience App", d: "Payments, requests and notices in one app." },
      { t: "Portfolio Dashboard", d: "Occupancy, yield and maintenance across properties." },
    ],
    useCases: [
      { t: "Faster lead response", d: "AI assistants reply in seconds, day or night." },
      { t: "Less admin", d: "Automated rent, reminders and maintenance tickets." },
      { t: "Smarter pricing", d: "Data-backed pricing and investment decisions." },
    ],
    stack: ["Next.js", "React Native", "Node.js", "PostgreSQL", "Mapbox", "Google Maps", "Stripe", "AWS", "OpenAI"],
    faqs: [
      { q: "Can you build a listings portal like the big sites?", a: "Yes, with fast search, maps, alerts and enquiry management." },
      { q: "Do you integrate with property portals?", a: "Yes. We can sync listings and leads with major portals." },
      { q: "Can tenants pay rent in the app?", a: "Yes, with secure payment providers and automatic reminders." },
      { q: "Do you build for developers and landlords?", a: "Yes. We build for agencies, developers, landlords and property managers." },
    ],
  },
];

export const industrySlug = (name: string) => slugify(name);
export const findIndustry = (slug: string) => industryDetails.find((i) => slugify(i.name) === slug);
