import type { Metadata } from "next";
import { breadcrumbSchema, faqSchema } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import { pageMeta } from "@/lib/seo";
import { ArrowUpRight, Mail } from "lucide-react";
import { PageHero, Heading, CardGrid, CtaBand } from "@/components/page";
import { Reveal } from "@/components/ui";
import Faq from "@/components/Faq";
import { careers } from "@/content/company";
import { stats, site } from "@/content/site";

export const metadata: Metadata = pageMeta({
  title: "Careers: Software, Data & AI Jobs in Jaipur",
  description: "Join Mintaera Technologies in Jaipur or remotely. Open roles in software engineering, data engineering, AI/ML, QA and delivery with real client projects and senior mentors.",
  path: "/careers/",
  keywords: ["IT jobs in Jaipur","software developer jobs Jaipur","data engineer jobs","AI ML jobs India","remote developer jobs India","Mintaera careers"],
});

export default function CareersPage() {
  const apply = `mailto:${site.email}?subject=${encodeURIComponent("Job application")}`;
  return (
    <>
      <JsonLd data={[breadcrumbSchema([{ name: "Careers", path: "/careers/" }]), faqSchema(careers.faqs)]} />
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Careers" }]}
        eyebrow="Careers"
        title={careers.hero.title}
        accent={careers.hero.accent}
        intro={careers.hero.intro}
        primary={{ label: "See open positions", href: "#positions" }}
      />

      <section className="bg-white py-20 md:py-28">
        <div className="container">
          <Heading eyebrow="Why Mintaera" title="Where great people" accent="do great work." />
          <CardGrid items={careers.perks} />
        </div>
      </section>

      <section className="py-16">
        <div className="container">
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-4">
            {stats.map((st) => (
              <Reveal key={st.label} className="bg-white px-6 py-8 md:px-8">
                <p className="text-3xl font-light text-ink md:text-4xl">{st.value}</p>
                <p className="mt-2 text-sm text-ink/55">{st.label}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="positions" className="scroll-mt-24 bg-white py-20 md:py-28">
        <div className="container">
          <Heading eyebrow="Open positions" title="Find your" accent="next role." />
          <div className="border-t border-line">
            {careers.roles.map((r) => (
              <Reveal key={r.t} className="border-b border-line">
                <a href={apply} className="group flex flex-col gap-3 py-7 sm:flex-row sm:items-center sm:justify-between">
                  <span className="text-xl font-light text-ink transition-colors group-hover:text-brand">{r.t}</span>
                  <span className="flex items-center gap-4 text-sm text-ink/55">
                    <span className="rounded-full border border-ink/15 px-3 py-1">{r.type}</span>
                    <span>{r.loc}</span>
                    <ArrowUpRight size={16} className="text-ink/40 transition-all group-hover:rotate-45 group-hover:text-brand" />
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-10 flex flex-col items-start justify-between gap-6 rounded-2xl bg-paper p-8 sm:flex-row sm:items-center">
            <div>
              <p className="text-lg font-light text-ink">Don’t see the right role?</p>
              <p className="mt-1 text-sm font-light text-ink/60">Send your CV and tell us what you’d love to work on.</p>
            </div>
            <a href={apply} className="btn-primary"><Mail size={16} /> {site.email}</a>
          </Reveal>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Heading eyebrow="FAQ" title="Questions about" accent="joining us." />
          </div>
          <Faq items={careers.faqs} />
        </div>
      </section>

      <CtaBand title="Want to work" accent="with us instead?" text="If you’re a business looking for a technology partner, we’d love to hear from you." />
    </>
  );
}
