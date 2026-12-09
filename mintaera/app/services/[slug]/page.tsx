import type { Metadata } from "next";
import { pageMeta, serviceSeo, serviceSchema, breadcrumbSchema, faqSchema } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PageHero, Heading, CardGrid, ProcessSteps, CtaBand } from "@/components/page";
import { Reveal } from "@/components/ui";
import Faq from "@/components/Faq";
import CaseCard from "@/components/CaseCard";
import { serviceDetails, findService, groupCommon, fill, slugify } from "@/content/services";
import { industryDetails } from "@/content/industries";
import { caseStudies } from "@/content/caseStudies";
import { stats, site, megaServices } from "@/content/site";

export function generateStaticParams() {
  return serviceDetails.map((s) => ({ slug: slugify(s.title) }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const slug = (await params).slug;
  const s = findService(slug);
  if (!s) return { title: "Services" };
  const seo = serviceSeo[slug];
  return pageMeta({
    title: seo?.title ?? `${s.title} Services`,
    description: seo?.description ?? s.intro,
    path: `/services/${slug}/`,
    keywords: [...(seo?.keywords ?? []), `${s.title} services`, `${s.title} company`, s.group],
  });
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const s = findService((await params).slug);
  if (!s) notFound();
  const common = groupCommon[s.group];
  const related = (megaServices.find((g) => g.group === s.group)?.items ?? []).filter((i) => i.title !== s.title);

  return (
    <>
      <JsonLd
        data={[
          serviceSchema({ name: serviceSeo[slugify(s.title)]?.title ?? `${s.title} Services`, description: serviceSeo[slugify(s.title)]?.description ?? s.intro, path: `/services/${slugify(s.title)}/`, category: s.group }),
          breadcrumbSchema([{ name: "Services", path: "/services/" }, { name: s.title, path: `/services/${slugify(s.title)}/` }]),
          faqSchema(common.faqs.map((f) => ({ q: fill(f.q, s.title), a: fill(f.a, s.title) }))),
        ]}
      />
      {/* 1. Hero */}
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Services", href: "/services/" }, { label: s.title }]}
        eyebrow={s.title}
        title={s.headline}
        intro={s.intro}
        primary={{ label: "Book a Discovery Call", href: site.bookingUrl }}
        secondary={{ label: "See Our Work", href: "/case-studies/" }}
      />

      {/* 2. What we offer */}
      <section className="bg-white py-20 md:py-28">
        <div className="container">
          <Heading eyebrow="What we offer" title={s.title} accent="services." intro={`Everything you need to plan, build and run ${s.title} that delivers measurable results.`} />
          <CardGrid items={s.offers} />
        </div>
      </section>

      {/* 3. Why choose us */}
      <section data-header="dark" className="relative overflow-hidden bg-ink-900 py-20 text-white md:py-28">
        <div className="grid-lines absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
        <div className="container relative">
          <Heading eyebrow="Why choose us" title={`Why companies choose Mintaera for`} accent={`${s.title}.`} dark />
          <div className="grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
            {common.why.map((w, i) => (
              <Reveal key={w.t} delay={(i % 3) * 70} className="bg-ink-900">
                <div className="group h-full p-8 transition-colors hover:bg-white/[0.03]">
                  <span className="font-logo text-3xl font-semibold text-brand/40 transition-colors group-hover:text-brand-300">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-4 text-lg font-light text-white">{w.t}</h3>
                  <p className="mt-2 text-sm font-light leading-relaxed text-white/55">{w.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Proven results (real company figures) */}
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

      {/* 5. Process */}
      <section className="py-20 md:py-28">
        <div className="container">
          <Heading eyebrow="Our process" title="How we deliver" accent={s.title + "."} />
          <ProcessSteps steps={common.process} />
        </div>
      </section>

      {/* 6. Industries */}
      <section className="bg-white py-20 md:py-24">
        <div className="container">
          <Heading eyebrow="Industries we serve" title={`${s.title} across`} accent="industries." />
          <div className="flex flex-wrap gap-3">
            {industryDetails.map((ind) => (
              <a key={ind.name} href={`/industries/${slugify(ind.name)}/`} className="group inline-flex items-center gap-2 rounded-full border border-ink/15 px-5 py-2.5 text-sm text-ink/70 transition-all hover:border-brand hover:bg-brand hover:text-white">
                {ind.name} <ArrowUpRight size={14} className="transition-transform group-hover:rotate-45" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Client success */}
      <section data-header="dark" className="bg-ink-900 py-20 text-white md:py-24">
        <div className="container">
          <Heading
            eyebrow="Client success"
            title="Real problems."
            accent="Measurable outcomes."
            dark
            action={<a href="/case-studies/" className="flex items-center gap-1.5 text-sm text-brand-300 transition hover:text-white">All case studies <ArrowRight size={15} /></a>}
          />
          <div className="grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 md:grid-cols-3">
            {caseStudies.slice(0, 3).map((c, i) => <CaseCard key={c.slug} c={c} i={i} compact />)}
          </div>
        </div>
      </section>

      {/* 8. FAQ */}
      <section className="bg-white py-20 md:py-28">
        <div className="container grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Heading eyebrow="FAQ" title="Frequently asked" accent="questions." />
          </div>
          <Faq items={common.faqs.map((f) => ({ q: fill(f.q, s.title), a: fill(f.a, s.title) }))} />
        </div>
      </section>

      {/* 9. Related services */}
      {related.length > 0 && (
        <section className="py-20">
          <div className="container">
            <Heading eyebrow={`More in ${s.group}`} title="Related" accent="services." />
            <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => (
                <a key={r.title} href={`/services/${slugify(r.title)}/`} className="group flex items-start justify-between gap-4 bg-white p-6 transition-colors hover:bg-brand-50/60">
                  <span>
                    <span className="block text-[15px] text-ink group-hover:text-brand">{r.title}</span>
                    <span className="mt-1 block text-sm font-light text-ink/55">{r.desc}</span>
                  </span>
                  <ArrowUpRight size={16} className="mt-1 shrink-0 text-ink/30 transition-all group-hover:rotate-45 group-hover:text-brand" />
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand title={`Ready to talk about`} accent={`${s.title}?`} />
    </>
  );
}
