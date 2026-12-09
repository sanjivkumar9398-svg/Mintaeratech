import type { Metadata } from "next";
import { pageMeta, industrySeo, breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check } from "lucide-react";
import { PageHero, Heading, CardGrid, ProcessSteps, CtaBand } from "@/components/page";
import { Reveal } from "@/components/ui";
import Faq from "@/components/Faq";
import { industryDetails, findIndustry, industrySlug } from "@/content/industries";
import { groupCommon, slugify } from "@/content/services";
import { stats, site } from "@/content/site";

export function generateStaticParams() {
  return industryDetails.map((i) => ({ slug: slugify(i.name) }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const slug = (await params).slug;
  const ind = findIndustry(slug);
  if (!ind) return { title: "Industries" };
  return pageMeta({
    title: `${ind.name} Software Development & AI Solutions`,
    description: ind.intro,
    path: `/industries/${slug}/`,
    keywords: [...(industrySeo[slug] ?? []), `${ind.name} software solutions`, `${ind.name} technology services`],
  });
}

export default async function IndustryPage({ params }: { params: Promise<{ slug: string }> }) {
  const ind = findIndustry((await params).slug);
  if (!ind) notFound();
  const others = industryDetails.filter((i) => i.name !== ind.name);

  return (
    <>
      <JsonLd
        data={[
          serviceSchema({ name: `${ind.name} Software Development & AI Solutions`, description: ind.intro, path: `/industries/${industrySlug(ind.name)}/`, category: ind.name }),
          breadcrumbSchema([{ name: "Industries", path: "/industries/" }, { name: ind.name, path: `/industries/${industrySlug(ind.name)}/` }]),
          faqSchema(ind.faqs),
        ]}
      />
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Industries", href: "/industries/" }, { label: ind.name }]}
        eyebrow={ind.name}
        title={ind.headline}
        accent={ind.accent}
        intro={ind.intro}
        primary={{ label: "Book a Discovery Call", href: site.contactUrl }}
        secondary={{ label: "See Our Work", href: "/case-studies/" }}
      />

      {/* What we offer */}
      <section className="bg-white py-20 md:py-28">
        <div className="container">
          <Heading eyebrow="What we offer" title="Technology services for" accent={`${ind.name}.`} />
          <CardGrid items={ind.offers} />
        </div>
      </section>

      {/* Why Mintaera */}
      <section className="py-20 md:py-28">
        <div className="container grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Heading eyebrow="Why Mintaera" title={ind.whyTitle} />
          </div>
          <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
            {ind.why.map((w, i) => (
              <Reveal key={w.t} delay={i * 70} className="bg-white">
                <div className="group h-full p-8 transition-colors hover:bg-brand-50/60">
                  <span className="font-logo text-4xl font-semibold text-brand-200 transition-colors group-hover:text-brand">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-5 text-lg font-light text-ink">{w.t}</h3>
                  <p className="mt-2 text-sm font-light leading-relaxed text-ink/60">{w.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Proven outcomes */}
      <section className="bg-white py-16">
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

      {/* What we build */}
      <section data-header="dark" className="relative overflow-hidden bg-ink-900 py-20 text-white md:py-28">
        <div className="grid-lines absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
        <div className="container relative">
          <Heading eyebrow="What we build" title={`Solutions for`} accent={`${ind.name}.`} dark />
          <div className="grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 md:grid-cols-2">
            {ind.solutions.map((s, i) => (
              <Reveal key={s.t} delay={(i % 2) * 80} className="bg-ink-900">
                <div className="group flex h-full items-start justify-between gap-6 p-8 transition-colors hover:bg-white/[0.03] md:p-10">
                  <div>
                    <span className="text-xs tracking-widest text-brand-300">{String(i + 1).padStart(2, "0")}</span>
                    <h3 className="mt-4 text-xl font-light text-white md:text-2xl">{s.t}</h3>
                    <p className="mt-2 max-w-md text-[15px] font-light leading-relaxed text-white/55">{s.d}</p>
                  </div>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 text-white/50 transition-all group-hover:border-brand group-hover:bg-brand group-hover:text-white">
                    <ArrowUpRight size={16} />
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 md:py-28">
        <div className="container">
          <Heading eyebrow="Our process" title={`How we deliver ${ind.name}`} accent="projects." />
          <ProcessSteps steps={groupCommon.Engineering.process} />
        </div>
      </section>

      {/* Use cases + Tech stack */}
      <section className="bg-white py-20 md:py-28">
        <div className="container grid gap-16 lg:grid-cols-2">
          <div>
            <Heading eyebrow="Use cases" title="What it looks like" accent="in practice." />
            <ul className="space-y-6">
              {ind.useCases.map((u) => (
                <Reveal key={u.t}>
                  <li className="flex gap-4">
                    <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand"><Check size={15} /></span>
                    <div>
                      <p className="text-lg font-light text-ink">{u.t}</p>
                      <p className="mt-1 text-sm font-light text-ink/60">{u.d}</p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
          <div>
            <Heading eyebrow="Technology stack" title="Tools and platforms" accent="we work with." />
            <Reveal className="flex flex-wrap gap-2">
              {ind.stack.map((t) => (
                <span key={t} className="rounded-xl border border-line bg-paper px-4 py-2.5 text-sm text-ink/70">{t}</span>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 md:py-28">
        <div className="container grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Heading eyebrow="FAQ" title={`Common questions about`} accent={`${ind.name}.`} />
          </div>
          <Faq items={ind.faqs} />
        </div>
      </section>

      {/* Other industries */}
      <section className="bg-white py-16">
        <div className="container">
          <p className="text-sm uppercase tracking-wider text-ink/50">Other industries</p>
          <div className="mt-5 flex flex-wrap gap-3">
            {others.map((o) => (
              <a key={o.name} href={`/industries/${slugify(o.name)}/`} className="group inline-flex items-center gap-2 rounded-full border border-ink/15 px-5 py-2.5 text-sm text-ink/70 transition-all hover:border-brand hover:bg-brand hover:text-white">
                {o.name} <ArrowUpRight size={14} className="transition-transform group-hover:rotate-45" />
              </a>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title={`Building something in`} accent={`${ind.name}?`} />
    </>
  );
}
