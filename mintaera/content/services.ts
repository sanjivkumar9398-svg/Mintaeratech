/**
 * SERVICE PAGES — one entry per service (URL: /services/<slug>).
 * Shared sections (Why us, Process, FAQ) come from `groupCommon` below,
 * with {s} replaced by the service name.
 */

export const slugify = (s: string) =>
  s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

type Offer = { t: string; d: string };
export type ServiceDetail = { title: string; group: string; headline: string; intro: string; offers: Offer[] };

export const serviceDetails: ServiceDetail[] = [
  // ───────── Engineering ─────────
  {
    title: "Custom Software", group: "Engineering",
    headline: "Custom software shaped around how your business actually works",
    intro: "Off-the-shelf tools force you to bend your process to fit them. We build software that fits you instead: secure, scalable and fully owned by your team.",
    offers: [
      { t: "Enterprise Platforms", d: "Core business systems that unify teams, data and workflows in one place." },
      { t: "Internal Tools & Portals", d: "Admin panels, partner portals and dashboards that remove manual work." },
      { t: "Workflow Automation", d: "Rules engines and approvals that move work forward without spreadsheets." },
      { t: "API & Integrations", d: "Clean APIs that connect your CRM, ERP, payments and third-party tools." },
      { t: "SaaS Product Builds", d: "Multi-tenant products with billing, roles and analytics built in." },
      { t: "Re-platforming", d: "Rebuild fragile legacy apps on a modern, maintainable stack." },
    ],
  },
  {
    title: "Web Applications", group: "Engineering",
    headline: "Fast, secure web applications your customers enjoy using",
    intro: "From customer portals to complex dashboards, we design and build web apps that load fast, look sharp and scale as your traffic grows.",
    offers: [
      { t: "Customer Portals", d: "Self-service accounts, orders and support in one secure place." },
      { t: "Progressive Web Apps", d: "App-like experiences that work offline and install from the browser." },
      { t: "Dashboards & Admin", d: "Real-time data views and controls for operations teams." },
      { t: "eCommerce Platforms", d: "Headless storefronts and checkout flows built to convert." },
      { t: "Marketing Sites", d: "Fast, SEO-ready sites your team can update without developers." },
      { t: "Accessibility & UX", d: "WCAG-compliant interfaces that work for every user." },
    ],
  },
  {
    title: "Mobile Apps", group: "Engineering",
    headline: "Mobile apps built for performance, retention and growth",
    intro: "We ship native and cross-platform apps for iOS and Android, with the analytics and release process to keep improving them after launch.",
    offers: [
      { t: "iOS & Android Apps", d: "Native apps in Swift and Kotlin where performance matters most." },
      { t: "Cross-platform Apps", d: "One codebase with React Native or Flutter to reach both stores faster." },
      { t: "App Modernization", d: "Rescue slow, crash-prone apps with a clean rebuild or refactor." },
      { t: "Offline & Sync", d: "Apps that keep working in the field and sync when back online." },
      { t: "In-app Payments", d: "Subscriptions, wallets and secure checkout flows." },
      { t: "Release & Analytics", d: "CI/CD to the stores, crash reporting and product analytics." },
    ],
  },
  {
    title: "Cloud & DevOps", group: "Engineering",
    headline: "Cloud foundations and DevOps that let you ship with confidence",
    intro: "We design cloud setups on AWS, GCP or Azure and automate delivery, so releases are routine, environments are consistent and outages are rare.",
    offers: [
      { t: "Cloud Architecture", d: "Secure, scalable foundations designed for your workload and budget." },
      { t: "CI/CD Pipelines", d: "Automated build, test and deploy for every change." },
      { t: "Infrastructure as Code", d: "Terraform and Pulumi so every environment is reproducible." },
      { t: "Kubernetes & Containers", d: "Container platforms that scale services up and down automatically." },
      { t: "Observability", d: "Logs, metrics and alerts that surface problems before users do." },
      { t: "Security & Compliance", d: "IAM, secrets and policies built for audits from day one." },
    ],
  },
  {
    title: "Cloud Migration", group: "Engineering",
    headline: "Move to the cloud with minimal risk and no surprise downtime",
    intro: "We plan, rehearse and run migrations in stages, so your business keeps running while your systems move to a faster, cheaper platform.",
    offers: [
      { t: "Migration Assessment", d: "Inventory, dependencies and a costed plan before anything moves." },
      { t: "Lift & Shift", d: "Fast moves for stable workloads with immediate cost benefits." },
      { t: "Re-architecture", d: "Refactor key systems to use managed, cloud-native services." },
      { t: "Data Migration", d: "Zero-loss database moves with validation and rollback plans." },
      { t: "Hybrid & Multi-cloud", d: "Connect on-premise and cloud systems securely." },
      { t: "Post-migration Tuning", d: "Right-size resources and cut waste after go-live." },
    ],
  },
  {
    title: "MVP Development", group: "Engineering",
    headline: "Test your idea with a working product before you commit to a full build",
    intro: "We turn ideas into clickable prototypes and launchable MVPs in weeks, so you can validate with real users and investors before scaling up.",
    offers: [
      { t: "Discovery Sprint", d: "Define the core problem, users and must-have features in days." },
      { t: "Clickable Prototypes", d: "Interactive designs to test with users before writing code." },
      { t: "Proof of Concept", d: "Prove the risky technical part works before you invest further." },
      { t: "MVP Build", d: "A lean, production-ready first version you can launch." },
      { t: "User Testing", d: "Structured feedback sessions that shape what comes next." },
      { t: "Scale-up Roadmap", d: "A clear plan to grow the MVP into a full product." },
    ],
  },
  // ───────── Data & AI ─────────
  {
    title: "AI & Machine Learning", group: "Data & AI",
    headline: "Predictive models that forecast, score and recommend",
    intro: "We build machine learning that runs in production, not just in a notebook, with the monitoring to keep it accurate as your data changes.",
    offers: [
      { t: "Demand Forecasting", d: "Predict sales, stock and capacity with confidence ranges." },
      { t: "Risk & Fraud Scoring", d: "Models that flag risky transactions and customers in real time." },
      { t: "Recommendation Engines", d: "Personalised products and content that lift conversion." },
      { t: "Computer Vision", d: "Inspection, detection and document reading from images." },
      { t: "Predictive Maintenance", d: "Spot equipment failures before they stop production." },
      { t: "MLOps", d: "Pipelines to train, deploy, monitor and retrain models." },
    ],
  },
  {
    title: "Generative AI", group: "Data & AI",
    headline: "Practical generative AI built on your own content and data",
    intro: "We help you move from ChatGPT experiments to secure, reliable GenAI features that save time and create value across the business.",
    offers: [
      { t: "Knowledge Assistants", d: "Ask questions of your documents and get answers with sources." },
      { t: "Content Generation", d: "On-brand drafts for marketing, sales and support at scale." },
      { t: "Document Processing", d: "Extract, summarise and classify contracts, invoices and forms." },
      { t: "Copilots for Teams", d: "AI helpers built into the tools your people already use." },
      { t: "Fine-tuning & RAG", d: "Models grounded in your data for accurate, domain-specific output." },
      { t: "Guardrails & Evaluation", d: "Testing, safety filters and monitoring for trustworthy AI." },
    ],
  },
  {
    title: "AI Agents & Chatbots", group: "Data & AI",
    headline: "AI agents that answer, act and hand off to humans when needed",
    intro: "We build chat and voice agents that resolve real requests, connect to your systems, and escalate gracefully when a person should step in.",
    offers: [
      { t: "Customer Support Agents", d: "Resolve common questions 24/7 across web, WhatsApp and email." },
      { t: "Voice Agents", d: "Natural phone agents for bookings, follow-ups and triage." },
      { t: "Sales & Lead Qualification", d: "Agents that qualify leads and book meetings into your calendar." },
      { t: "Internal Helpdesks", d: "HR and IT assistants that answer policy and how-to questions." },
      { t: "Multi-agent Workflows", d: "Agents that coordinate multi-step tasks across systems." },
      { t: "Human Handoff", d: "Smooth escalation with full context to your team." },
    ],
  },
  {
    title: "Intelligent Automation", group: "Data & AI",
    headline: "Remove manual steps from operations, finance and support",
    intro: "We combine workflow automation with AI to take repetitive, rules-based work off your team’s plate, accurately and with a full audit trail.",
    offers: [
      { t: "Process Discovery", d: "Find the tasks where automation pays back fastest." },
      { t: "Invoice & Document Automation", d: "Capture, check and post documents without manual entry." },
      { t: "Back-office Workflows", d: "Onboarding, approvals and reconciliations that run themselves." },
      { t: "RPA Modernization", d: "Replace brittle bots with robust API and AI-driven flows." },
      { t: "Email & Ticket Triage", d: "Classify, route and draft replies automatically." },
      { t: "Automation Monitoring", d: "Dashboards that show volume, savings and exceptions." },
    ],
  },
  {
    title: "Data Engineering", group: "Data & AI",
    headline: "Reliable data pipelines that bring every source into one place",
    intro: "Good AI and reporting start with good data. We build the pipelines, warehouses and quality checks that make your data trustworthy.",
    offers: [
      { t: "Data Warehouses", d: "Modern warehouses on BigQuery, Snowflake or Redshift." },
      { t: "ETL / ELT Pipelines", d: "Automated ingestion from apps, databases and APIs." },
      { t: "Real-time Streaming", d: "Event pipelines for live dashboards and instant decisions." },
      { t: "Data Quality", d: "Tests and alerts that catch bad data before it spreads." },
      { t: "Data Governance", d: "Access controls, lineage and privacy built in." },
      { t: "Lakehouse Architecture", d: "One platform for analytics and machine learning." },
    ],
  },
  {
    title: "Analytics & BI", group: "Data & AI",
    headline: "Dashboards leaders trust, with the numbers that drive revenue",
    intro: "We turn raw data into clear dashboards and self-serve analytics, so every team works from the same, accurate numbers.",
    offers: [
      { t: "Executive Dashboards", d: "The KPIs leadership needs, updated automatically." },
      { t: "Self-serve Analytics", d: "Let teams explore data without waiting on analysts." },
      { t: "Revenue & Sales Analytics", d: "Pipeline, conversion and forecast views in one place." },
      { t: "Customer Analytics", d: "Cohorts, churn and lifetime value you can act on." },
      { t: "Embedded Analytics", d: "Dashboards built into your product for your customers." },
      { t: "BI Migration", d: "Move from spreadsheets or legacy BI to modern tools." },
    ],
  },
  // ───────── Consulting & Teams ─────────
  {
    title: "Technology Consulting", group: "Consulting & Teams",
    headline: "Clear technical direction from people who have built it before",
    intro: "Whether you are planning a platform, choosing vendors or fixing a stalled programme, we give you honest, senior advice you can act on.",
    offers: [
      { t: "Technology Roadmaps", d: "A prioritised plan linking technology to business goals." },
      { t: "Architecture Reviews", d: "Independent checks on scalability, security and cost." },
      { t: "Vendor Selection", d: "Unbiased comparisons and build-vs-buy decisions." },
      { t: "AI Readiness", d: "Where AI fits, what data you need and what to do first." },
      { t: "Programme Recovery", d: "Diagnose and rescue projects that have gone off track." },
      { t: "Fractional CTO", d: "Senior technology leadership without a full-time hire." },
    ],
  },
  {
    title: "Product Strategy", group: "Consulting & Teams",
    headline: "Decide what to build next, and why, from real customer insight",
    intro: "We help you focus on the features that move revenue and retention, backed by research, data and fast experiments.",
    offers: [
      { t: "Product Discovery", d: "Interviews and research to find the real customer problems." },
      { t: "Roadmap Prioritisation", d: "Score ideas by impact and effort to focus the team." },
      { t: "UX & Service Design", d: "Journeys and prototypes that remove friction." },
      { t: "Pricing & Packaging", d: "Plans and tiers that match how customers buy." },
      { t: "Experimentation", d: "A/B tests and launches that prove what works." },
      { t: "Go-to-market Support", d: "Launch plans that connect product and sales." },
    ],
  },
  {
    title: "Dedicated Teams", group: "Consulting & Teams",
    headline: "A full, self-managed team that ships under your goals",
    intro: "Get a ready-made team of engineers, designers and a delivery lead who work as an extension of your company, with clear reporting every week.",
    offers: [
      { t: "Cross-functional Squads", d: "Engineers, QA, design and a delivery lead in one team." },
      { t: "Fast Onboarding", d: "Teams productive within weeks, not months." },
      { t: "Agile Delivery", d: "Sprints, demos and transparent progress tracking." },
      { t: "Flexible Scaling", d: "Grow or shrink the team as priorities change." },
      { t: "Knowledge Transfer", d: "Documentation and handover so you are never locked in." },
      { t: "Time-zone Overlap", d: "Working hours aligned with your core team." },
    ],
  },
  {
    title: "Staff Augmentation", group: "Consulting & Teams",
    headline: "Senior specialists who slot into your team within days",
    intro: "Only the top 1% of professionals are handpicked. Add the exact skills you are missing, from AI engineers to DevOps, without the hiring delay.",
    offers: [
      { t: "AI & Data Specialists", d: "ML engineers, data scientists and data engineers." },
      { t: "Full-stack Developers", d: "Senior engineers across modern web and mobile stacks." },
      { t: "Cloud & DevOps Engineers", d: "Specialists for AWS, GCP, Azure and Kubernetes." },
      { t: "QA & Automation", d: "Testers who build reliable automated suites." },
      { t: "Designers & PMs", d: "UX designers and product managers on demand." },
      { t: "Flexible Contracts", d: "Monthly engagements that scale with your needs." },
    ],
  },
  // ───────── Optimization ─────────
  {
    title: "Legacy Modernization", group: "Optimization",
    headline: "Modernize ageing systems without disrupting the business",
    intro: "We refactor, re-platform or gradually replace legacy software, keeping operations running while you gain speed, security and lower costs.",
    offers: [
      { t: "Modernization Assessment", d: "Map risks, dependencies and the best path forward." },
      { t: "Incremental Replacement", d: "Replace modules step by step, not in one risky cutover." },
      { t: "Code Refactoring", d: "Untangle and document code so teams can change it safely." },
      { t: "Database Modernization", d: "Move to modern, scalable databases with zero data loss." },
      { t: "API Enablement", d: "Wrap old systems in APIs so new tools can connect." },
      { t: "UI Refresh", d: "Modern interfaces on top of proven back-end logic." },
    ],
  },
  {
    title: "Performance Tuning", group: "Optimization",
    headline: "Find and fix the bottlenecks slowing your product down",
    intro: "Slow pages and timeouts cost revenue. We profile your stack end to end and fix what matters most, with before-and-after measurements.",
    offers: [
      { t: "Performance Audit", d: "Profile front end, APIs and databases to find bottlenecks." },
      { t: "Database Optimization", d: "Queries, indexes and caching that cut response times." },
      { t: "Front-end Speed", d: "Faster page loads and better Core Web Vitals." },
      { t: "Load Testing", d: "Know your limits before peak traffic finds them." },
      { t: "Caching & CDN", d: "Serve content closer to users and reduce server load." },
      { t: "Scalability Planning", d: "Architecture changes that support future growth." },
    ],
  },
  {
    title: "Cloud Cost Optimization", group: "Optimization",
    headline: "Cut your cloud bill without cutting reliability",
    intro: "Most companies overspend on cloud. We find the waste, right-size resources and put guardrails in place so savings last.",
    offers: [
      { t: "Cost Audit", d: "A line-by-line view of where your cloud money goes." },
      { t: "Right-sizing", d: "Match resources to real usage, not guesses." },
      { t: "Reserved & Spot Planning", d: "Commit wisely and use cheaper capacity where safe." },
      { t: "Storage & Data Costs", d: "Lifecycle rules and tiering for data you rarely use." },
      { t: "FinOps Dashboards", d: "Cost visibility by team, product and environment." },
      { t: "Budget Guardrails", d: "Alerts and policies that stop surprise bills." },
    ],
  },
  {
    title: "QA & Testing", group: "Optimization",
    headline: "Testing that catches issues before your users do",
    intro: "We combine automated and manual testing so every release is safer, faster and backed by evidence, not hope.",
    offers: [
      { t: "Test Automation", d: "Reliable UI, API and unit test suites in your pipeline." },
      { t: "Manual & Exploratory", d: "Human testers who think like real users." },
      { t: "Performance Testing", d: "Load and stress tests for critical journeys." },
      { t: "Security Testing", d: "Vulnerability scans and penetration test support." },
      { t: "Mobile & Device Testing", d: "Coverage across real devices and browsers." },
      { t: "QA Strategy", d: "A testing approach matched to your risk and release pace." },
    ],
  },
  {
    title: "Software Audit", group: "Optimization",
    headline: "An honest assessment of code quality, security and risk",
    intro: "Before you invest, acquire or rebuild, get a clear, independent view of what you have, what is risky and what to fix first.",
    offers: [
      { t: "Code Quality Review", d: "Maintainability, test coverage and technical debt." },
      { t: "Security Review", d: "Vulnerabilities, secrets handling and access controls." },
      { t: "Architecture Review", d: "Scalability, resilience and cost of the current design." },
      { t: "Technical Due Diligence", d: "Investor- and acquirer-ready reports." },
      { t: "Process Review", d: "How the team builds, tests and releases software." },
      { t: "Prioritised Fix Plan", d: "A clear, costed list of what to do next." },
    ],
  },
  {
    title: "Support & Maintenance", group: "Optimization",
    headline: "Monitoring, updates and fixes that keep everything running",
    intro: "We look after your applications after launch with 24/7 monitoring, fast fixes and steady improvements, so your team can focus on what is next.",
    offers: [
      { t: "24/7 Monitoring", d: "Alerts and on-call response around the clock." },
      { t: "Bug Fixing", d: "Clear SLAs for issues of every severity." },
      { t: "Security Updates", d: "Patches and dependency upgrades applied safely." },
      { t: "Performance Care", d: "Regular reviews to keep things fast and lean." },
      { t: "Small Enhancements", d: "Ongoing improvements from a reserved monthly budget." },
      { t: "Monthly Reporting", d: "Uptime, incidents and work done, in plain language." },
    ],
  },
].map((s) => s as ServiceDetail);

export const serviceSlug = (title: string) => slugify(title);
export const findService = (slug: string) => serviceDetails.find((s) => slugify(s.title) === slug);

type Common = { why: Offer[]; process: Offer[]; faqs: { q: string; a: string }[] };

export const groupCommon: Record<string, Common> = {
  Engineering: {
    why: [
      { t: "Senior engineers only", d: "The people in your first call are the people who build your product." },
      { t: "You own everything", d: "Code, designs and documentation are yours from day one." },
      { t: "Working demos every sprint", d: "See real progress every two weeks, not just status reports." },
      { t: "Built to scale", d: "Architecture and testing designed for growth, not just launch day." },
      { t: "Security by default", d: "Access controls, encryption and reviews in every build." },
      { t: "Honest estimates", d: "Clear scope, risks and costs before work begins." },
    ],
    process: [
      { t: "Discovery", d: "Understand goals, users and constraints." },
      { t: "Scoping & Plan", d: "Milestones, costs and risks agreed in writing." },
      { t: "Design", d: "Architecture and UX that fit the problem." },
      { t: "Build in Sprints", d: "Working software every two weeks." },
      { t: "Test & Launch", d: "Automated testing and a smooth go-live." },
      { t: "Support & Grow", d: "Monitoring, fixes and new features." },
    ],
    faqs: [
      { q: "How long does a {s} project take?", a: "Most first releases take 8 to 16 weeks depending on scope. We agree milestones up front and show working software every sprint." },
      { q: "Do we own the code?", a: "Yes. All code, designs and documentation belong to you from day one, with no lock-in." },
      { q: "Which technologies do you use?", a: "We pick proven tools for your needs, typically React, Next.js, Node, Python, .NET, Flutter and the major clouds." },
      { q: "Can you work with our in-house team?", a: "Absolutely. We often build alongside internal teams and hand over cleanly when the work is done." },
      { q: "Do you offer fixed-price projects?", a: "Yes, for well-defined scopes. For evolving products we recommend monthly sprints with full transparency." },
    ],
  },
  "Data & AI": {
    why: [
      { t: "Production, not pilots", d: "We ship AI that runs reliably in your real systems." },
      { t: "Data first", d: "We fix the data foundations so models stay accurate." },
      { t: "Secure by design", d: "Your data stays private, with access controls and audit trails." },
      { t: "Measurable ROI", d: "Every project starts with the metric it must move." },
      { t: "Model-agnostic", d: "We use the best model for the job, open-source or commercial." },
      { t: "Ongoing care", d: "Monitoring and retraining keep results improving over time." },
    ],
    process: [
      { t: "Use-case Discovery", d: "Find where AI creates the most value." },
      { t: "Data Readiness", d: "Assess and prepare the data you need." },
      { t: "Prototype", d: "Prove accuracy on real examples quickly." },
      { t: "Build & Integrate", d: "Connect the solution to your workflows." },
      { t: "Test & Launch", d: "Evaluate quality, safety and performance." },
      { t: "Monitor & Improve", d: "Track results and retrain as needed." },
    ],
    faqs: [
      { q: "How quickly can we see results from {s}?", a: "Most clients see a working prototype within 3 to 6 weeks and a production release within 2 to 4 months." },
      { q: "Is our data safe?", a: "Yes. We follow strict access controls and can deploy within your own cloud so data never leaves your environment." },
      { q: "Which AI models do you use?", a: "We work with OpenAI, Anthropic, Google and open-source models, choosing what fits your accuracy, cost and privacy needs." },
      { q: "Do we need a lot of data to start?", a: "Not always. We assess what you have and often start with existing documents or systems data." },
      { q: "What happens after launch?", a: "We monitor accuracy and costs, and improve the solution as your data and needs change." },
    ],
  },
  "Consulting & Teams": {
    why: [
      { t: "Top 1% talent", d: "Every specialist is handpicked and vetted for real-world experience." },
      { t: "Fast start", d: "Specialists can join within days, teams within weeks." },
      { t: "Your process, your tools", d: "We adapt to how you work, not the other way round." },
      { t: "Transparent reporting", d: "Weekly updates on progress, risks and next steps." },
      { t: "Flexible scaling", d: "Scale up or down month to month." },
      { t: "No lock-in", d: "Clear handovers and documentation at every stage." },
    ],
    process: [
      { t: "Discovery Call", d: "Understand your goals and gaps." },
      { t: "Proposal", d: "The right mix of people, scope and cost." },
      { t: "Match & Interview", d: "Meet handpicked candidates or leads." },
      { t: "Onboarding", d: "Access, tools and context in days." },
      { t: "Delivery", d: "Regular check-ins and clear reporting." },
      { t: "Review & Scale", d: "Adjust the team as priorities change." },
    ],
    faqs: [
      { q: "How fast can {s} start?", a: "Individual specialists can often start within a week. Full teams typically start within two to three weeks." },
      { q: "How do you vet your people?", a: "Only the top 1% of professionals are handpicked after technical interviews, practical tasks and reference checks." },
      { q: "Can we interview candidates first?", a: "Yes. You meet and approve everyone before they join your project." },
      { q: "What if someone isn’t the right fit?", a: "We replace them quickly at no extra cost and make sure knowledge is handed over." },
      { q: "Which time zones do you cover?", a: "We provide 24/7 global delivery and align working hours with your core team." },
    ],
  },
  Optimization: {
    why: [
      { t: "Measured results", d: "Before-and-after numbers for every change we make." },
      { t: "Low-risk changes", d: "Incremental improvements with rollback plans." },
      { t: "Senior specialists", d: "Experienced engineers who have fixed this before." },
      { t: "Clear priorities", d: "We fix what matters most to your business first." },
      { t: "Knowledge transfer", d: "Your team learns how to keep things healthy." },
      { t: "24/7 support", d: "Global coverage when systems need attention." },
    ],
    process: [
      { t: "Assessment", d: "Understand the current state and pain points." },
      { t: "Baseline", d: "Measure performance, cost or quality today." },
      { t: "Prioritise", d: "Rank fixes by impact and effort." },
      { t: "Improve", d: "Apply changes in safe, small steps." },
      { t: "Verify", d: "Measure results against the baseline." },
      { t: "Sustain", d: "Monitoring and guardrails to keep the gains." },
    ],
    faqs: [
      { q: "How long does {s} take?", a: "Assessments usually take 1 to 3 weeks. Improvements then roll out in small, measurable steps." },
      { q: "Will this disrupt our users?", a: "No. We work incrementally with testing and rollback plans so the business keeps running." },
      { q: "Do you work with any tech stack?", a: "We work across most modern and legacy stacks, cloud providers and databases." },
      { q: "How do we measure success?", a: "We agree baseline metrics up front and report before-and-after results." },
      { q: "Can you support us afterwards?", a: "Yes. We offer ongoing support and maintenance with clear SLAs." },
    ],
  },
};

export const fill = (text: string, s: string) => text.replace(/\{s\}/g, s);
