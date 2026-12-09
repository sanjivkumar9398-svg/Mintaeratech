import type { Metadata } from "next";
import { breadcrumbSchema } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import { pageMeta } from "@/lib/seo";
import { ArrowUpRight } from "lucide-react";
import { PageHero, CtaBand } from "@/components/page";
import { Reveal } from "@/components/ui";
import { articles } from "@/content/insights";

export const metadata: Metadata = pageMeta({
  title: "Insights: AI, Software, Cloud & Data Articles",
  description: "Practical guides on AI readiness, rescuing software projects, cloud cost savings, build vs buy decisions and turning data into revenue, from the Mintaera team.",
  path: "/insights/",
  keywords: ["AI readiness checklist","software project management","cloud cost savings","build vs buy software","data strategy articles"],
});

export default function InsightsPage() {
  const [featured, ...rest] = articles;
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Insights", path: "/insights/" }])} />
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Insights" }]}
        eyebrow="Insights & resources"
        title="Practical insights."
        accent="Straight from the team."
        intro="Ideas, playbooks and lessons from real projects in AI, software, cloud and growth."
      />
      <section className="py-20 md:py-28">
        <div className="container">
          <Reveal>
            <a href={`/insights/${featured.slug}/`} className="group relative mb-6 flex min-h-[360px] flex-col justify-end overflow-hidden rounded-2xl p-8 text-white md:p-12"
              style={{ background: "linear-gradient(to top, rgba(11,36,32,.97) 0%, rgba(11,36,32,.7) 50%, rgba(11,36,32,.35) 100%), linear-gradient(135deg,#0E9C8E,#0B2420)" }}>
              <div className="grid-lines absolute inset-0" />
              <div className="absolute -right-10 -top-10 h-72 w-72 rounded-full bg-brand/40 blur-[90px] transition group-hover:bg-brand/60" />
              <div className="relative max-w-2xl">
                <span className="rounded-full bg-white/15 px-3 py-1 text-xs backdrop-blur">Featured · {featured.category}</span>
                <h2 className="mt-5 text-3xl font-light leading-snug md:text-4xl">{featured.title}</h2>
                <p className="mt-3 text-[15px] font-light text-white/65">{featured.excerpt}</p>
                <p className="mt-6 flex items-center gap-2 text-sm text-brand-300">{featured.date} · {featured.read} <ArrowUpRight size={15} /></p>
              </div>
            </a>
          </Reveal>
          <div className="grid gap-6 md:grid-cols-2">
            {rest.map((a, i) => (
              <Reveal key={a.slug} delay={(i % 2) * 80}>
                <a href={`/insights/${a.slug}/`} className="card card-hover group flex h-full flex-col p-8">
                  <p className="text-xs text-brand">{a.category} · <span className="text-ink/40">{a.date} · {a.read}</span></p>
                  <h2 className="mt-4 text-xl font-light leading-snug text-ink transition-colors group-hover:text-brand md:text-2xl">{a.title}</h2>
                  <p className="mt-3 flex-1 text-sm font-light leading-relaxed text-ink/60">{a.excerpt}</p>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm text-ink transition-colors group-hover:text-brand">Read article <ArrowUpRight size={15} /></span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
