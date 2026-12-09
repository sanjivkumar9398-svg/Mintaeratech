import type { Metadata } from "next";
import { pageMeta, articleSchema, breadcrumbSchema, caseStudySeoTitle } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { PageHero, Heading } from "@/components/page";
import { Reveal } from "@/components/ui";
import CaseCard from "@/components/CaseCard";
import { caseStudies, findCaseStudy } from "@/content/caseStudies";
import { site } from "@/content/site";

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const slug = (await params).slug;
  const c = findCaseStudy(slug);
  if (!c) return { title: "Case Study" };
  return pageMeta({
    title: caseStudySeoTitle[slug] ?? c.title,
    description: c.summary,
    path: `/case-studies/${slug}/`,
    type: "article",
    image: c.image.replace(/\.webp$/, ".jpg"),
    keywords: [`${c.service} case study`, `${c.industry} case study`, c.service, c.industry, ...c.facts.filter((f) => f.label === "Platform").map((f) => f.value)],
  });
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const c = findCaseStudy((await params).slug);
  if (!c) notFound();
  const more = caseStudies.filter((x) => x.slug !== c.slug).slice(0, 3);

  return (
    <>
      <JsonLd
        data={[
          articleSchema({ type: "Article", title: c.title, description: c.summary, path: `/case-studies/${c.slug}/`, image: c.image }),
          breadcrumbSchema([{ name: "Case Studies", path: "/case-studies/" }, { name: c.title, path: `/case-studies/${c.slug}/` }]),
        ]}
      />
      {/* 1. Hero + project facts */}
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Case Studies", href: "/case-studies/" }, { label: `${c.industry} · ${c.service}` }]}
        eyebrow={`${c.industry} · ${c.service}`}
        title={c.title}
        titleClass="text-3xl md:text-4xl lg:text-[44px]"
        intro={c.summary}
      >
        <div className="mt-12 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <dl className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-sm">
            {c.facts.map((f, i) => (
              <div key={f.label} className={`flex flex-col gap-1 px-6 py-4 sm:flex-row sm:items-center sm:justify-between ${i ? "border-t border-white/10" : ""}`}>
                <dt className="text-xs uppercase tracking-[0.16em] text-white/40">{f.label}</dt>
                <dd className="text-sm text-white/85 sm:text-right">{f.value}</dd>
              </div>
            ))}
          </dl>
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10">
            {c.metrics.map((m) => (
              <div key={m.label} className="flex flex-col justify-end bg-[#0B2420]/80 p-6">
                <p className="text-3xl font-light text-brand-300 md:text-4xl">{m.value}</p>
                <p className="mt-2 text-xs uppercase tracking-[0.1em] text-white/55">{m.label}</p>
              </div>
            ))}
          </div>
        </div>
      </PageHero>

      {/* 2. The problem */}
      <section className="bg-white py-20 md:py-28">
        <div className="container grid gap-12 lg:grid-cols-[1fr_1.1fr]">
          <div className="lg:self-start">
            <Heading eyebrow="The problem" title={c.problemTitle} accent={c.problemAccent} />
          </div>
          <Reveal className="space-y-5 lg:pt-12">
            {c.problem.map((p) => (
              <p key={p} className="text-base font-light leading-relaxed text-ink/70 md:text-lg">{p}</p>
            ))}
          </Reveal>
        </div>
      </section>

      {/* 3. Scope of work */}
      <section className="py-20 md:py-28">
        <div className="container">
          <Heading eyebrow="Scope of work" title="What we were asked" accent="to build." />
          <div className="border-t border-line">
            {c.scope.map((s, i) => (
              <Reveal key={s.t} className="group border-b border-line">
                <div className="flex flex-col gap-4 py-9 md:flex-row md:gap-10">
                  <span className="w-12 shrink-0 pt-1 text-xs font-light tracking-widest text-ink/45">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="text-xl font-light text-ink transition-colors group-hover:text-brand md:w-80 md:shrink-0 md:text-2xl">{s.t}</h3>
                  <p className="max-w-xl text-base font-light leading-relaxed text-ink/65">{s.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. How it works (system flow) */}
      <section className="bg-white py-20 md:py-28">
        <div className="container">
          <Heading eyebrow="How it works" title={c.flowTitle} />
          <Reveal>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
              {c.flow.map((f, i) => (
                <div key={f.t} className="relative">
                  <div className="h-full rounded-2xl border border-line bg-paper p-5 transition-colors hover:border-brand-200">
                    <span className="text-[11px] tracking-widest text-brand">{String(i + 1).padStart(2, "0")}</span>
                    <p className="mt-3 text-[15px] text-ink">{f.t}</p>
                    <p className="mt-1 text-xs font-light text-ink/50">{f.d}</p>
                  </div>
                  {i < c.flow.length - 1 && (
                    <span className="flow-dot absolute -right-[9px] top-1/2 z-10 hidden h-4 w-4 -translate-y-1/2 items-center justify-center rounded-full bg-brand text-white lg:flex">
                      <ArrowRight size={10} />
                    </span>
                  )}
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. How we worked (timeline, optional) */}
      {c.timeline && c.timeline.length > 0 && (
        <section className="py-20 md:py-28">
          <div className="container grid gap-12 lg:grid-cols-[1fr_1.3fr]">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <Heading eyebrow="How we worked" title={c.timelineTitle ?? "How we worked."} />
            </div>
            <div className="relative border-l border-line pl-8 md:pl-12">
              {c.timeline!.map((t, i) => (
                <Reveal key={t.t} delay={i * 80} className="relative pb-12 last:pb-0">
                  <span className="absolute -left-[41px] top-1 flex h-4 w-4 items-center justify-center rounded-full border-2 border-brand bg-white md:-left-[57px]" />
                  <p className="text-xs uppercase tracking-[0.18em] text-brand">{t.when}</p>
                  <h3 className="mt-2 text-xl font-light text-ink md:text-2xl">{t.t}</h3>
                  <p className="mt-2 max-w-xl text-base font-light leading-relaxed text-ink/65">{t.d}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 6. Results */}
      <section data-header="dark" className="relative overflow-hidden bg-ink-900 py-20 text-white md:py-28">
        <div className="grid-lines absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
        <div className="container relative">
          <Heading eyebrow="Results" title="What changed" accent="after go-live." dark />
          <div className={`grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 ${c.results.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
            {c.results.map((r) => (
              <Reveal key={r.label} className="bg-ink-900">
                <div className="h-full p-8 md:p-10">
                  <p className="text-xs uppercase tracking-[0.16em] text-white/40">Before · <span className="normal-case tracking-normal">{r.before}</span></p>
                  <p className="mt-8 font-num text-5xl font-extralight tracking-[-0.04em] text-brand-300 md:text-6xl">{r.value}</p>
                  <p className="mt-3 text-sm uppercase tracking-[0.1em] text-white/70">{r.label}</p>
                  <p className="mt-5 max-w-md text-[15px] font-light leading-relaxed text-white/60">{r.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
          {c.quote && (
            <Reveal>
              <figure className="mt-14 rounded-3xl border border-white/10 bg-white/[0.04] p-8 md:p-12">
                <span className="block font-serif text-6xl leading-none text-brand-300/70">&ldquo;</span>
                <blockquote className="mt-2 max-w-4xl text-lg font-light leading-relaxed text-white/85 md:text-xl">{c.quote.text}</blockquote>
                <figcaption className="mt-8 flex items-center gap-3 text-sm text-white/55">
                  <span className="h-px w-8 bg-brand" />
                  {c.quote.author}
                </figcaption>
              </figure>
            </Reveal>
          )}
        </div>
      </section>

      {/* 7. Is this your situation? */}
      <section className="bg-white py-20 md:py-28">
        <div className="container grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <div>
            <Heading eyebrow="Is this your situation?" title={c.situationTitle} accent={c.situationAccent} intro={c.situationIntro} />
            <ul className="space-y-4">
              {c.situation.map((s) => (
                <Reveal key={s}>
                  <li className="flex items-start gap-3 text-base font-light text-ink/75">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand"><Check size={14} /></span>
                    {s}
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
          <Reveal>
            <div className="rounded-3xl bg-ink-900 p-8 text-white md:p-10">
              <p className="text-2xl font-light leading-snug">Sounds familiar? Let’s look at your situation together.</p>
              <p className="mt-3 text-sm font-light text-white/60">A 30-minute call with a senior engineer. No sales pitch, just honest next steps.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={site.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">Book a Discovery Call <ArrowRight size={16} /></a>
                <a href="/contact/" className="btn-ghost-dark">Contact Us</a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 8. More work */}
      <section data-header="dark" className="bg-ink-900 py-20 text-white md:py-24">
        <div className="container">
          <Heading
            eyebrow="More work"
            title="More problems"
            accent="we’ve solved."
            dark
            action={
              <a href="/case-studies/" className="flex items-center gap-1.5 text-sm text-brand-300 transition hover:text-white">
                All case studies <ArrowRight size={15} />
              </a>
            }
          />
          <div className="grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 md:grid-cols-3">
            {more.map((m) => (
              <CaseCard key={m.slug} c={m} i={caseStudies.indexOf(m)} compact />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
