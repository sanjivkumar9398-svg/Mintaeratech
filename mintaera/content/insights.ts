/**
 * INSIGHTS / BLOG (URL: /insights/<slug>)
 * Sample articles: edit, replace or add your own.
 */

export type Article = {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  read: string;
  date: string;
  body: { h: string; p: string[] }[];
};

export const articles: Article[] = [
  {
    slug: "is-your-business-ready-for-ai",
    category: "Data & AI",
    title: "How to tell if your business is ready for AI: a practical checklist",
    excerpt: "Before you invest, check these five foundations. Most failed AI projects skip at least two of them.",
    read: "8 min read",
    date: "Dec 2026",
    body: [
      { h: "Start with a problem, not a model", p: ["The most successful AI projects begin with a clear business problem: a slow process, a costly error or a missed opportunity. If you can’t name the metric you want to move, you’re not ready to choose a model.", "Write down the decision or task you want to improve, who does it today, and what a 10% improvement would be worth."] },
      { h: "Check your data foundations", p: ["AI is only as good as the data behind it. Ask three questions: do we have the data, can we access it easily, and can we trust it? If the answer to any is no, fix that first.", "Often the first phase of an AI project is really a data project, and that’s fine."] },
      { h: "Plan for people, not just technology", p: ["The people who will use the AI need to trust it. Involve them early, show how decisions are made, and keep humans in the loop for anything high-stakes."] },
      { h: "Think about running it, not just building it", p: ["Models drift as the world changes. Budget for monitoring, retraining and support from day one, or your results will quietly fade."] },
      { h: "Start small and prove value", p: ["Pick one use case, prove it works on real data, then scale. A focused pilot that delivers beats a big programme that never ships."] },
    ],
  },
  {
    slug: "rescuing-a-stalled-software-project",
    category: "Engineering",
    title: "Rescuing a stalled software project: the first 30 days",
    excerpt: "Deadlines slipped, budget gone, trust low. Here’s how we approach a recovery in the first month.",
    read: "6 min read",
    date: "Nov 2026",
    body: [
      { h: "Week 1: Listen and look", p: ["We start by talking to everyone involved and reading the code, the tickets and the documentation. The goal is to understand what actually exists, not what the status reports say."] },
      { h: "Week 2: Find the real blockers", p: ["Most stalled projects have two or three root causes: unclear scope, fragile architecture, or a missing skill on the team. We name them plainly."] },
      { h: "Week 3: Reset the plan", p: ["With the facts in hand, we agree a realistic scope and timeline. Sometimes that means cutting features to protect the launch date."] },
      { h: "Week 4: Ship something", p: ["Nothing rebuilds trust like working software. We aim to deliver a visible improvement by the end of the first month."] },
    ],
  },
  {
    slug: "cut-your-cloud-bill",
    category: "Optimization",
    title: "Five quick wins to cut your cloud bill without slowing down",
    excerpt: "Most companies overspend on cloud by a wide margin. These five steps are the fastest way to claw it back.",
    read: "5 min read",
    date: "Nov 2026",
    body: [
      { h: "1. Turn off what nobody uses", p: ["Old test environments, forgotten databases and idle machines add up. A simple audit usually finds savings in the first week."] },
      { h: "2. Right-size your resources", p: ["Many servers run at a fraction of their capacity. Matching size to real usage is often the biggest single saving."] },
      { h: "3. Commit where it’s safe", p: ["Reserved capacity and savings plans can cut costs significantly for steady workloads."] },
      { h: "4. Tier your storage", p: ["Move rarely used data to cheaper storage classes automatically with lifecycle rules."] },
      { h: "5. Make costs visible", p: ["Tag resources by team and product, and share a monthly cost dashboard. What gets measured gets managed."] },
    ],
  },
  {
    slug: "build-buy-or-partner",
    category: "Consulting",
    title: "Build, buy or partner? A decision framework for leaders",
    excerpt: "A simple way to decide whether to build software in-house, buy a product or bring in a partner.",
    read: "7 min read",
    date: "Oct 2026",
    body: [
      { h: "Is it a differentiator?", p: ["If the capability is what makes you different from competitors, lean towards building it. If it’s standard, buy it."] },
      { h: "How fast do you need it?", p: ["Buying is fastest for standard needs. Partnering is often fastest for custom needs when your team is stretched."] },
      { h: "Who will run it long-term?", p: ["Every option has a running cost. Make sure someone owns the system after launch, whether that’s your team or a partner."] },
      { h: "Blend the options", p: ["Most companies end up with a mix: buy the commodity parts, build the differentiators, and use partners to move faster on both."] },
    ],
  },
  {
    slug: "turning-product-data-into-revenue",
    category: "Growth",
    title: "Turning product data into revenue: where to start",
    excerpt: "Your product already knows which customers will grow, churn or buy more. Here’s how to listen.",
    read: "4 min read",
    date: "Oct 2026",
    body: [
      { h: "Connect product and revenue data", p: ["Usage data lives in one place and revenue data in another. Joining them is the first step to seeing which behaviours lead to growth."] },
      { h: "Find the leading signals", p: ["Look for actions that predict upgrades or churn, like adding team members or skipping logins. These become your early warning system."] },
      { h: "Act on the signals", p: ["Route signals to the right people: success teams for churn risk, sales for expansion opportunities, marketing for nurture."] },
      { h: "Measure and repeat", p: ["Track what happens after each action, and keep refining. Small, steady improvements compound quickly."] },
    ],
  },
];

export const findArticle = (slug: string) => articles.find((a) => a.slug === slug);
