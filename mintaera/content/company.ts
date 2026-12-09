/**
 * ABOUT, CAREERS and FAQ content.
 * Items in [brackets] are placeholders: replace with your real details.
 */

export const about = {
  hero: {
    title: "The growth partner that treats",
    accent: "your problem as our own.",
    intro:
      "Mintaera Technologies is the technology arm of Mintaera Group. We help growing companies build software, put AI to work and scale their teams, with senior people accountable for real business outcomes.",
  },
  solve: [
    "Projects that stall halfway and never reach launch",
    "AI pilots that never make it into production",
    "Teams stretched too thin to deliver the roadmap",
    "Legacy systems that slow every new idea down",
  ],
  story: {
    title: "Why we started",
    accent: "Mintaera.",
    paragraphs: [
      "Too many businesses had the ambition but not the right partner. They worked with vendors who promised everything, delivered late and disappeared after go-live.",
      "Mintaera was built to be different: technology-driven growth consultants who stay accountable from the first call to long after launch. We handpick only the top 1% of professionals, and we measure our success by our clients’ results.",
      "Today we are a team of 50+ technology professionals based in Jaipur, India, with 250+ projects delivered for clients across North America, Europe, the Middle East and Asia-Pacific. Our work ranges from AI that settles insurance claims in minutes and Power BI platforms for banks and manufacturers to senior engineers embedded in fast-growing product teams. Our mission stays the same: empower organisations with innovative technology and exceptional talent, and be the partner they trust to deliver.",
    ],
  },
  pillars: [
    { t: "What we do", d: "We design, build and run software, data and AI systems, and provide expert teams that plug into yours." },
    { t: "How we do it", d: "Senior people, clear scope, working demos every sprint and complete transparency on progress and risk." },
    { t: "Why it matters", d: "Technology should grow revenue, cut costs or reduce risk. If it doesn’t move a number, we don’t build it." },
  ],
  values: [
    { t: "Ownership", d: "We treat every project as if it were our own business." },
    { t: "Honesty", d: "We say what we see, including the risks and the trade-offs." },
    { t: "Craft", d: "Clean code, good design and documentation that lasts." },
    { t: "Speed with care", d: "Move fast, but never at the expense of quality or security." },
    { t: "Partnership", d: "We succeed only when our clients do." },
    { t: "Learning", d: "We stay curious and keep raising the bar." },
  ],
  /**
   * ADVISORS (About page). To add a photo, put a square image (at least 600x600)
   * in public/team/ and set `image` to its path, e.g. "/team/advisor-1.webp" (WebP or JPG).
   * Leave linkedin as "" to hide the LinkedIn button.
   */
  advisors: [
    {
      name: "Yogesh Singh",
      title: "VP of Quality & Engineering",
      bio: "",
      image: "/team/advisor-1.webp",
      linkedin: "",
    },
    {
      name: "Raghav Gaur",
      title: "President of Sales",
      bio: "",
      image: "/team/advisor-2.webp",
      linkedin: "",
    },
  ] as { name: string; title: string; bio: string; image: string; linkedin: string }[],
  faqs: [
    { q: "What types of companies do you work with?", a: "Growing and mid-size companies, from funded startups to established businesses, where technology decisions directly affect revenue, cost or risk." },
    { q: "How quickly can you start?", a: "Specialists can often start within a week, and project teams within two to three weeks after scoping." },
    { q: "Do you work on fixed-price or time-and-materials?", a: "Both. Fixed price suits well-defined scopes; monthly sprints suit evolving products. We’ll recommend what fits." },
    { q: "How do you keep us updated?", a: "Weekly updates, working demos every sprint and shared access to boards, so you always know where things stand." },
    { q: "Do you sign NDAs and who owns the IP?", a: "Yes, we sign NDAs before detailed discussions, and you own all code, designs and IP from day one." },
    { q: "Where is your team based?", a: "Our office is in Jaipur, India, and we deliver for clients worldwide with 24/7 support." },
  ],
};

export const careers = {
  hero: {
    title: "Do the best work",
    accent: "of your career.",
    intro: "Join a team of handpicked engineers, designers and consultants building software, data and AI systems for companies around the world.",
  },
  perks: [
    { t: "Flexible working", d: "Hybrid and remote options with hours that respect your life." },
    { t: "High-impact projects", d: "Real products for real businesses, not endless maintenance." },
    { t: "Learning budget", d: "Courses, certifications and conferences, paid for." },
    { t: "Health & wellbeing", d: "Health cover and time off when you need it." },
    { t: "Senior colleagues", d: "Learn from experienced people who love their craft." },
    { t: "Modern stack", d: "AI, cloud and the latest frameworks, used properly." },
  ],
  roles: [
    // [REPLACE with your real open positions — or leave empty to show only the general application]
    { t: "[Senior Full-stack Engineer]", type: "Full-time", loc: "Jaipur / Remote" },
    { t: "[AI / ML Engineer]", type: "Full-time", loc: "Jaipur / Remote" },
    { t: "[Cloud & DevOps Engineer]", type: "Full-time", loc: "Remote" },
  ],
  faqs: [
    { q: "What is the hiring process?", a: "A short intro call, a practical skills exercise, a technical interview with senior team members and a final conversation about fit." },
    { q: "Do you hire remotely?", a: "Yes, for many roles. Each listing shows whether it’s remote, hybrid or office-based." },
    { q: "What technologies do you use?", a: "Modern web and mobile frameworks, Python and Node.js, major cloud platforms and leading AI models." },
    { q: "How do you support growth?", a: "Mentoring, a learning budget, clear career paths and varied projects across industries." },
  ],
};
