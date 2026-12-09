/**
 * CASE STUDY PAGES (URL: /case-studies/<slug>)
 * Imported from mintaeratech.com/case-studies (Dec 2023 posts).
 * Figures come from the "Business Impacts" graphics on those posts.
 */

type Item = { t: string; d: string };
export type CaseStudy = {
  slug: string;
  industry: string;
  service: string;
  title: string;
  image: string;
  summary: string;
  facts: { label: string; value: string }[];
  metrics: { value: string; label: string }[];
  problemTitle: string;
  problemAccent: string;
  problem: string[];
  scope: Item[];
  flowTitle: string;
  flow: { t: string; d: string }[];
  timelineTitle?: string;
  timeline?: { when: string; t: string; d: string }[];
  results: { before: string; value: string; label: string; d: string }[];
  situationTitle: string;
  situationAccent: string;
  situationIntro: string;
  situation: string[];
  quote?: { text: string; author: string };
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "ai-vehicle-damage-detection-insurance",
    industry: "BFSI",
    service: "Computer Vision",
    title: "AI vehicle damage detection for a leading private insurer",
    image: "/case-studies/insurance.webp",
    summary:
      "Motor claims at one of India's leading private general insurers waited 10 to 12 days for a physical inspection. We built RAPID, an AI image analytics platform that assesses vehicle damage from photos and estimates repair costs, so many claims now settle on the spot.",
    facts: [
      { label: "Client", value: "Leading private general insurer, India" },
      { label: "Industry", value: "BFSI · Motor insurance" },
      { label: "Footprint", value: "131 offices · 90,000+ intermediaries" },
      { label: "Platform", value: "Azure ML · Databricks · YOLO-V3 · Mask R-CNN" },
    ],
    metrics: [
      { value: "Minutes", label: "Claim settlement, down from 10 to 12 days" },
      { value: "60%+", label: "Peripheral-damage claims fast-tracked" },
    ],
    problemTitle: "Every motor claim waited for an inspector.",
    problemAccent: "Customers waited 10 to 12 days.",
    problem: [
      "The insurer offers health, travel and motor cover through 131 offices and more than 90,000 intermediaries across India. Motor claims could not move until an inspector had physically seen the vehicle.",
      "That meant 10 to 12 days per settlement, heavy documentation and repeated back-and-forth with inspectors, even for minor, obvious damage.",
      "The existing Tableau reporting had no built-in NLP or machine learning, which made it hard to report on and improve the process.",
    ],
    scope: [
      { t: "Damage detection models", d: "Image detection algorithms that identify vehicle damage, built with Azure ML and Azure Cognitive Services." },
      { t: "Large-scale model training", d: "The Azure Custom Vision model was trained on more than 10 million sample images, then calibrated and tuned." },
      { t: "Image processing pipeline", d: "Photos stored in Azure Blob are processed in Databricks with computer vision pre-processing before scoring." },
      { t: "Assessment and cost estimates", d: "An ensemble of Azure Custom Vision, a custom YOLO-V3 model and Mask R-CNN produces instant damage reports and repair cost estimates in a customer app." },
    ],
    flowTitle: "Customer uploads photos. The model assesses damage. The claim settles.",
    flow: [
      { t: "Photo upload", d: "Customer app" },
      { t: "Azure Blob", d: "Image storage" },
      { t: "Databricks", d: "Pre-processing" },
      { t: "Model ensemble", d: "Custom Vision · YOLO-V3 · Mask R-CNN" },
      { t: "Damage report", d: "Instant" },
      { t: "Cost estimate", d: "Settlement" },
    ],
    results: [
      { before: "10 to 12 days per claim", value: "Minutes", label: "Claim settlement", d: "Eligible claims are assessed and settled on the spot in minutes, instead of waiting days for a physical inspection." },
      { before: "Every claim inspected", value: "60%+", label: "Faster approvals", d: "Claims involving peripheral damage are approved quickly without a site visit." },
      { before: "Inspectors on every case", value: "Focus", label: "On complex claims", d: "Inspectors now concentrate on complex claims, bringing cost savings and higher efficiency." },
    ],
    situationTitle: "If your claims depend on site visits,",
    situationAccent: "AI can take the first look.",
    situationIntro: "Most claims involve damage a trained model can assess from photos. That leaves your experts free for the cases that really need them.",
    situation: [
      "Settlements take days because every claim needs a physical inspection",
      "Inspectors spend most of their time on simple, low-value claims",
      "Customers complain about paperwork and slow approvals",
    ],
  },
  {
    slug: "business-intelligence-private-bank",
    industry: "BFSI",
    service: "Analytics & BI",
    title: "Faster, mobile-ready business intelligence for a private-sector bank",
    image: "/case-studies/fintech.webp",
    summary:
      "A private-sector Indian bank, established in 1994, ran its reporting on Excel, SAS and SSAS cubes that took three hours to refresh. We moved it to interactive Power BI reports on an Azure data warehouse, cutting refresh time to one hour and putting dashboards on every device.",
    facts: [
      { label: "Client", value: "Private-sector bank, India (est. 1994)" },
      { label: "Industry", value: "BFSI · Banking" },
      { label: "Delivered", value: "10 interactive Power BI reports" },
      { label: "Platform", value: "Azure Enterprise Data Warehouse · Power BI" },
    ],
    metrics: [
      { value: "1 hr", label: "Refresh time, down from 3 hrs" },
      { value: "10", label: "Interactive Power BI reports" },
    ],
    problemTitle: "Reports took hours to refresh",
    problemAccent: "and were hard to act on.",
    problem: [
      "The bank's business intelligence relied on Excel and SAS, with SQL Server Analysis Services (SSAS) as the main data source.",
      "SSAS cubes took three hours to refresh, which caused significant reporting delays for teams that needed current numbers.",
      "Reports had no interactive visualizations and did not work on mobile, so reporting was slow and decisions were harder to make.",
    ],
    scope: [
      { t: "Interactive Power BI reports", d: "Ten reports including a Locker Report, a Liability Report and an Investment Dashboard." },
      { t: "Azure data models", d: "Data models built on the Azure Enterprise Data Warehouse and connected to Power BI as the data source." },
      { t: "SSAS replacement", d: "SSAS cubes replaced with shared Power BI datasets." },
      { t: "Row-level security", d: "Report access set by each user's group level, improving data privacy and management." },
    ],
    flowTitle: "One governed warehouse. Shared datasets. Reports on any device.",
    flow: [
      { t: "Source systems", d: "Banking data" },
      { t: "Azure EDW", d: "Data models" },
      { t: "Shared datasets", d: "Replaces SSAS" },
      { t: "Row-level security", d: "By user group" },
      { t: "Power BI reports", d: "10 dashboards" },
      { t: "Any device", d: "Desktop & mobile" },
    ],
    results: [
      { before: "3-hour cube refresh", value: "1 hr", label: "Refresh time", d: "Teams get accurate data sooner, which means faster analytics." },
      { before: "Static Excel and SAS reports", value: "10", label: "Interactive reports", d: "Quick access to dashboards and simplified data exploration have improved decision-making." },
      { before: "Manual report preparation", value: "More", label: "Value-added work", d: "Employees spend less time producing reports and more time on higher-value tasks." },
    ],
    situationTitle: "If your reports are always a day behind,",
    situationAccent: "the stack is the problem.",
    situationIntro: "Slow cubes and spreadsheet reporting hold back the decisions that depend on them. A modern BI layer fixes both speed and access.",
    situation: [
      "Reporting still runs on Excel, SAS or legacy SSAS cubes",
      "Data refreshes take hours and reports are out of date",
      "Leaders can't open dashboards on their phones",
    ],
  },
  {
    slug: "azure-power-bi-analytics-chemical-manufacturer",
    industry: "Manufacturing",
    service: "Data Engineering",
    title: "Scalable Azure and Power BI analytics for a global chemical manufacturer",
    image: "/case-studies/manufacturing.webp",
    summary:
      "A chemical manufacturer belonging to a Fortune 500 group, with 18 plants across three countries, needed one analytics platform for its whole data estate. We built an Azure data platform with Power BI on top, replacing manual reports with daily dashboards and reducing data management effort by 40 to 50%.",
    facts: [
      { label: "Client", value: "Chemical manufacturer, part of a Fortune 500 group" },
      { label: "Industry", value: "Manufacturing · Chemicals" },
      { label: "Footprint", value: "18 plants · India, Thailand, Germany · 5,000+ staff" },
      { label: "Platform", value: "Azure Data Factory · Data Lake Gen2 · SQL MI · Power BI" },
    ],
    metrics: [
      { value: "40–50%", label: "Less data management effort" },
      { value: "Daily", label: "Updated statistics" },
    ],
    problemTitle: "Data across 18 plants,",
    problemAccent: "and no single view of it.",
    problem: [
      "Founded in the 1960s, the client has 18 manufacturing facilities in India, Thailand and Germany, more than 5,000 employees and customers in over 80 countries.",
      "It needed a customised analytics framework to connect, aggregate and analyse its data estate, and had no infrastructure for real-time insights, complex visualizations or built-in AI.",
      "Sales & Marketing and Finance tracked different KPIs with separate processes, and there was no flexible, scalable dashboarding with interactive reports.",
    ],
    scope: [
      { t: "Data ingestion with Azure Data Factory", d: "Data collected, cleaned and processed centrally, then migrated from source systems into Azure Data Lake." },
      { t: "Secure hybrid connectivity", d: "A self-hosted Integration Runtime inside the private network moves on-premises data to the cloud over ExpressRoute." },
      { t: "Central data repository", d: "Raw data lands in Azure Data Lake Storage Gen2, and data models and business logic run on Azure SQL Managed Instance." },
      { t: "Enterprise Power BI", d: "Dashboards and reports published across the organisation, with monitored pipelines that retry automatically on failure." },
    ],
    flowTitle: "From plant systems to enterprise dashboards, fully automated.",
    flow: [
      { t: "Source systems", d: "On-premises" },
      { t: "Integration Runtime", d: "Over ExpressRoute" },
      { t: "Data Factory", d: "Clean & process" },
      { t: "Data Lake Gen2", d: "Raw storage" },
      { t: "SQL Managed Instance", d: "Models & logic" },
      { t: "Power BI", d: "Enterprise reports" },
    ],
    timelineTitle: "Built, tested with the business, then rolled out.",
    timeline: [
      { when: "Build", t: "Data platform and pipelines", d: "Ingestion, storage and data models set up on Azure, with pipeline monitoring and automatic retries." },
      { when: "Validate", t: "User acceptance testing", d: "Business teams tested the reports and approved them before release." },
      { when: "Launch", t: "Production rollout", d: "Power BI dashboards and reports published across the enterprise." },
    ],
    results: [
      { before: "Manual data handling", value: "40–50%", label: "Less data management effort", d: "Moving to Power BI and a central data hub cut the effort needed to manage data by 40 to 50%." },
      { before: "Manual reports", value: "Daily", label: "Updated statistics", d: "All data is handled in one central hub, and Power BI reports show updated statistics every day." },
      { before: "Siloed department KPIs", value: "One", label: "Source of insight", d: "Comprehensive dashboards give teams across the organisation access to the same insights and data." },
    ],
    situationTitle: "If every department reports differently,",
    situationAccent: "you need one data platform.",
    situationIntro: "Multi-site manufacturers often run on disconnected data. A cloud data platform gives every team the same numbers, every day.",
    situation: [
      "Plants and departments each keep their own data and reports",
      "Reports are compiled by hand and are out of date when they arrive",
      "Your analytics can't scale as data and sites grow",
    ],
  },
  {
    slug: "embedded-engineers-hr-tech-saas",
    industry: "HR Tech",
    service: "Staff Augmentation",
    title: "How 3 embedded engineers doubled sprint velocity for an HR tech SaaS",
    image: "/case-studies/technology.webp",
    summary:
      "Three embedded engineers lifted sprint velocity 2.3x and shipped 4 stalled features in 3 months for a workforce management SaaS, saving $392,400 a year compared with hiring in the US.",
    facts: [
      { label: "Client", value: "HR tech SaaS · $8M ARR · 600+ customers" },
      { label: "Investment", value: "$17,300/month (3 engineers)" },
      { label: "Timeline", value: "First PRs in 5 days · full velocity in 3 weeks" },
      { label: "Status", value: "In production · 9 months" },
    ],
    metrics: [
      { value: "2.3x", label: "Sprint velocity (34 → 78 points)" },
      { value: "$392K", label: "Annual savings vs US hiring (65%)" },
    ],
    problemTitle: "14 months of roadmap,",
    problemAccent: "and capacity for 8.",
    problem: [
      "The client's workforce management platform serves 600+ mid-market companies. At $8M ARR and 45% year-over-year growth, its 7-engineer team was stretched across too many priorities: 14 months of P0/P1 roadmap against a velocity that would ship only 8 months of it.",
      "Hiring had failed. Two senior positions sat open for 4 months: 200+ applications, 40 phone screens and 3 offers, all 3 lost to counter-offers or competitors.",
      "A fully loaded US hire in their market cost $195K to $220K a year. They needed capacity immediately, not in 6 months.",
    ],
    scope: [
      { t: "Team assembly in 4 days", d: "Against the VP of Engineering's spec (2 senior full-stack engineers in React, TypeScript, NestJS and PostgreSQL, plus 1 Cypress QA automation engineer) we presented 5 profiles in 4 business days. He interviewed all 5 and selected 3." },
      { t: "Sprint Zero", d: "Access was set up on days 1 and 2. Each engineer then traced a core workflow and wrote a technical summary, building deep understanding in 48 hours and producing documentation the team had never had. First PRs went in on day 5." },
      { t: "Embedded in the client's cadence", d: "From week 3 the engineers worked in the client's biweekly sprints, Linear board, repos and Slack channels, with async daily updates, two sync standups a week in the overlap window and PR reviews within 24 hours." },
      { t: "Quality automation", d: "The QA engineer wrote 240+ Cypress tests in 2 months, raising coverage from 34% to 71% and cutting regression bugs by 60%." },
    ],
    flowTitle: "From spec to full sprint velocity in three weeks.",
    flow: [
      { t: "Spec", d: "VP of Engineering" },
      { t: "5 profiles", d: "In 4 business days" },
      { t: "Interviews", d: "3 selected" },
      { t: "Sprint Zero", d: "Codebase deep dive" },
      { t: "First PRs", d: "Day 5" },
      { t: "Full velocity", d: "Week 3" },
    ],
    timelineTitle: "Productive in weeks, not a 6-month hiring cycle.",
    timeline: [
      { when: "Week 1", t: "Team assembly", d: "5 candidate profiles in 4 business days. The client interviewed all 5 in 30-minute architecture conversations and selected 3." },
      { when: "Week 2", t: "Sprint Zero", d: "Access provisioned, guided codebase exploration and written technical summaries. First PRs submitted on day 5." },
      { when: "Week 3+", t: "Full sprint cadence", d: "Engineers working inside the client's own sprints, tools and review process." },
      { when: "Quarter 1", t: "4 stalled features shipped", d: "Compensation benchmarking, a drag-and-drop workflow builder, an advanced reporting engine (replacing static reports behind 30% of support tickets) and SAML SSO with directory sync, required by 12 enterprise prospects." },
      { when: "Month 9", t: "Extended and expanded", d: "The engagement was extended with no end date and grew from 3 to 5 engineers, with 2 more planned ahead of a Series C (as of March 2026)." },
    ],
    results: [
      { before: "34 points per sprint", value: "2.3x", label: "Sprint velocity", d: "78 points per sprint in the first 3 months. Tickets completed rose from 18 to 41, PRs merged from 22 to 52, and sprint commitment hit rate from 72% to 91%." },
      { before: "~$600,000/year for 3 US hires", value: "$392,400", label: "Annual savings (65%)", d: "The three engineers cost $207,600 a year, against about $600,000 for three equivalent US hires at roughly $200,000 each fully loaded." },
      { before: "34% test coverage", value: "71%", label: "Test coverage", d: "240+ Cypress tests written in 2 months, cutting regression bugs by 60%." },
      { before: "4-6 month hiring cycle", value: "5 days", label: "Time to first PR", d: "Productive in 2 weeks instead of after a 4 to 6 month hiring cycle." },
    ],
    situationTitle: "If hiring is slowing your roadmap,",
    situationAccent: "embed engineers instead.",
    situationIntro: "Senior engineers who work inside your sprints, tools and code reviews, productive in weeks instead of months.",
    situation: [
      "Senior roles have stayed open for months",
      "Your roadmap is far bigger than your team's velocity",
      "Enterprise deals are waiting on features you can't build fast enough",
    ],
    quote: {
      text: "I was hesitant about offshore augmentation. Our codebase is complex, our domain is nuanced, and I worried about communication friction. The Mintaera engineers were submitting PRs by day 5. By week 3, our internal team couldn't tell the difference between a PR from a Mintaera engineer and one from our own team. The code quality, the communication, the ownership mentality: it's exactly what I'd expect from a senior hire, at a third of the cost.",
      author: "VP of Engineering, HR tech SaaS",
    },
  },
];

export const findCaseStudy = (slug: string) => caseStudies.find((c) => c.slug === slug);
