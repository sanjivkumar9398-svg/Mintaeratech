import { ArrowRight, Star, Quote, PhoneCall, ClipboardList, Layers, Rocket } from "lucide-react";
import { Reveal, SectionHead } from "./ui";
import CaseCard from "./CaseCard";
import { caseStudies, testimonials, process, why } from "@/content/site";


export function CaseStudies() {
  return (
    <section id="work" data-header="dark" className="relative overflow-hidden bg-ink-900 py-20 text-white md:py-28">
      <div className="grid-lines absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
      <div className="container relative">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead eyebrow="Client success" title="Results that" accent="speak for themselves." dark />
          <Reveal>
            <a href="/case-studies/" className="flex items-center gap-1.5 text-sm font-medium text-brand-300 transition hover:text-white">
              View all case studies <ArrowRight size={15} />
            </a>
          </Reveal>
        </div>

        <div className="mt-14 grid border-y border-white/10 md:grid-cols-2">
          {caseStudies.map((c, i) => (
            <Reveal
              key={c.title}
              delay={(i % 2) * 100}
              className={`border-white/10 ${i % 2 === 0 ? "md:border-r" : ""} ${i < caseStudies.length - 2 ? "border-b" : i < caseStudies.length - 1 ? "border-b md:border-b-0" : ""}`}
            >
              <CaseCard c={c} i={i} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Testimonials() {
  return (
    <section data-header="dark" className="relative overflow-hidden bg-ink-900 py-20 text-white md:py-28">
      <div className="grid-lines absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
      <div className="absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-brand/60 to-transparent" />
      <div className="container relative">
        <SectionHead eyebrow="Client feedback" title="What our clients" accent="say about us." dark center />
        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={i} delay={i * 100}>
              <figure className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.04] p-8 transition hover:border-brand/40 hover:bg-white/[0.06]">
                <div className="flex items-center justify-between">
                  <span className="rounded-full border border-white/15 px-3 py-1 text-[10px] uppercase tracking-wider text-brand-200">{t.tag}</span>
                  <Quote size={28} className="text-white/10" />
                </div>
                <blockquote className="mt-6 flex-1 text-[15px] font-light leading-relaxed text-white/80">“{t.quote}”</blockquote>
                <figcaption className="mt-7 flex items-center gap-3 border-t border-white/10 pt-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand/25 text-brand-200">
                    <Quote size={15} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm text-white">{t.name}</span>
                    <span className="block text-xs text-white/45">{t.role}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const stepIcons = [PhoneCall, ClipboardList, Layers, Rocket];

export function Process() {
  return (
    <section id="process" className="py-20 md:py-28">
      <div className="container">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead eyebrow={process.eyebrow} title={process.title} accent={process.titleAccent} />
          <Reveal>
            <a href="#contact" className="btn-primary">Start a project <ArrowRight size={16} /></a>
          </Reveal>
        </div>
        <div className="relative mt-16 grid gap-10 md:grid-cols-4 md:gap-6">
          <div className="absolute left-0 right-0 top-6 hidden h-px bg-gradient-to-r from-brand/0 via-brand/40 to-brand/0 md:block" />
          {process.steps.map((s, i) => {
            const Icon = stepIcons[i];
            return (
              <Reveal key={s.title} delay={i * 120}>
                <div className="relative">
                  <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border border-brand-200 bg-white text-brand shadow-[0_0_0_6px_#FAFCFB]">
                    <Icon size={20} strokeWidth={1.6} />
                  </div>
                  <p className="mt-6 text-xs uppercase tracking-[0.16em] text-brand">Step 0{i + 1} · {s.time}</p>
                  <h3 className="mt-2 text-xl font-normal text-ink">{s.title}</h3>
                  <p className="mt-2 text-[15px] font-light leading-relaxed text-ink/60">{s.body}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Why() {
  return (
    <section id="why" className="bg-white py-20 md:py-28">
      <div className="container grid gap-14 lg:grid-cols-[1fr_1.4fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHead eyebrow={why.eyebrow} title={why.title} accent={why.titleAccent}>
            <p className="mt-6 max-w-md text-[15px] font-light leading-relaxed text-ink/60">
              Growth is a team sport. We show up as part of yours: transparent, senior and invested in the result.
            </p>
            <a href="#contact" className="btn-primary mt-8">Talk to our team <ArrowRight size={16} /></a>
          </SectionHead>
        </div>
        <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
          {why.items.map((w, i) => (
            <Reveal key={w.title} delay={i * 80} className="bg-white">
              <div className="group h-full p-8 transition hover:bg-brand-50/60">
                <span className="font-logo text-4xl font-semibold text-brand-200 transition group-hover:text-brand">0{i + 1}</span>
                <h3 className="mt-5 text-lg font-normal text-ink">{w.title}</h3>
                <p className="mt-2 text-[15px] font-light leading-relaxed text-ink/60">{w.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
