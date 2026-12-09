import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Reveal, SectionHead } from "./ui";
import HeroVisual from "./HeroVisual";
import { slugify } from "@/content/services";
import { hero, stats, clients, audience, services, megaServices, site } from "@/content/site";

export function Hero() {
  return (
    <section
      id="top" data-header="dark"
      className="relative overflow-hidden bg-ink-900 pb-24 pt-36 text-white md:pb-32 md:pt-44"
    >
      {/* background photo: dark teal satin folds (swap /public/hero/hero-silk.webp to change it) */}
      <div
        className="absolute inset-0 scale-105 animate-[heroDrift_28s_ease-in-out_infinite_alternate] bg-cover bg-center"
        style={{ backgroundImage: "url(/hero/hero-silk.webp)" }}
      />
      {/* fade so the headline stays readable */}
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(105deg, #0B2420 0%, rgba(11,36,32,.88) 32%, rgba(11,36,32,.35) 70%, rgba(11,36,32,.15) 100%)" }}
      />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#0B2420]/80 to-transparent" />

      <div className="container relative grid items-center gap-16 lg:grid-cols-[1.25fr_1fr]">
        <div>
          <span className="eyebrow eyebrow-dark animate-pop">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-300" />
            {hero.badge}
          </span>
          <h1 className="mt-7 text-[50px] font-light leading-[1.04] tracking-tight sm:text-7xl lg:text-[84px]">
            <span className="block animate-pop [text-wrap:balance]" style={{ animationDelay: "100ms" }}>{hero.line1}</span>
            <span className="block text-[1.22em] font-medium leading-[1] text-brand-300 animate-pop" style={{ animationDelay: "250ms" }}>{hero.line2}</span>
          </h1>
          <p className="mt-7 max-w-xl text-[15px] font-light leading-relaxed text-white/60 animate-pop md:text-base" style={{ animationDelay: "400ms" }}>
            {hero.body}
          </p>
          <div className="mt-10 flex flex-wrap gap-3 animate-pop" style={{ animationDelay: "550ms" }}>
            <a href={site.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn-white">
              {hero.primaryCta} <ArrowRight size={16} />
            </a>
            <a href="#work" className="btn-ghost-dark">{hero.secondaryCta}</a>
          </div>
        </div>

        <HeroVisual />
      </div>
    </section>
  );
}

export function Stats() {
  return (
    <section className="relative -mt-12 z-10">
      <div className="container">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line shadow-[0_30px_60px_-30px_rgba(11,36,32,.35)] md:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 80} className="bg-white px-6 py-8 md:px-8">
              <p className="text-3xl font-light text-ink md:text-4xl">{s.value}</p>
              <p className="mt-2 text-sm text-ink/55">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Clients() {
  // repeat the list so the marquee loops seamlessly, even with only a few clients
  const row = [...clients, ...clients, ...clients, ...clients];
  return (
    <section className="pb-8 pt-20 md:pt-24">
      <div className="container">
        <div className="flex items-center gap-4">
          <span className="h-px flex-1 bg-line" />
          <p className="text-xs uppercase tracking-[0.2em] text-ink/45">Trusted by our clients</p>
          <span className="h-px flex-1 bg-line" />
        </div>
        <div className="group relative mt-10 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
          <div className="flex w-max animate-marquee items-center gap-16 group-hover:[animation-play-state:paused] md:gap-24">
            {row.map((c, i) => (
              <span key={i} className="shrink-0" title={c.name}>
                {c.logo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={c.logo} alt={c.name} className="h-9 w-auto opacity-50 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0" />
                ) : (
                  <span className="whitespace-nowrap font-logo text-xl font-semibold tracking-tight text-ink/30 transition-colors duration-300 hover:text-brand md:text-2xl">
                    {c.name}
                  </span>
                )}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Audience() {
  return (
    <section className="py-16 md:py-24">
      <div className="container">
        <Reveal className="flex flex-col justify-between gap-8 border-b border-line pb-12 sm:flex-row sm:items-end md:pb-16">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="h-px w-6 bg-ink" />
              <p className="text-sm uppercase tracking-wider text-ink">{audience.eyebrow}</p>
            </div>
            <h2 className="text-3xl font-light leading-tight text-ink md:text-4xl lg:text-5xl">
              {audience.title}
              <br />
              <span className="text-brand">{audience.titleAccent}</span>
            </h2>
          </div>
          <p className="max-w-xs shrink-0 text-sm font-light leading-relaxed text-ink/65">{audience.side}</p>
        </Reveal>

        <div className="grid grid-cols-1 divide-y divide-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {audience.items.map((a, i) => (
            <Reveal
              key={a.title}
              delay={i * 100}
              className="group flex flex-col gap-5 py-10 first:pl-0 last:pr-0 sm:px-10 md:py-14 lg:px-14"
            >
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-ink/25 transition-colors duration-300 group-hover:border-brand group-hover:bg-brand">
                <span className="text-xs font-light tabular-nums text-ink/50 transition-colors duration-300 group-hover:text-white">0{i + 1}</span>
              </div>
              <div className="space-y-3">
                <h3 className="text-lg font-light leading-snug text-ink">{a.title}</h3>
                <p className="text-sm font-light leading-relaxed text-ink/70">{a.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Services() {
  return (
    <section id="services" className="bg-white py-20 md:py-28">
      <div className="container">
        <div className="mb-12 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end md:mb-16">
          <Reveal className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="h-px w-6 bg-ink" />
              <p className="text-sm uppercase tracking-wider text-ink">{services.eyebrow}</p>
            </div>
            <h2 className="text-3xl font-light leading-tight text-ink md:text-4xl lg:text-5xl">
              {services.title}
              <br />
              <span className="text-brand">{services.titleAccent}</span>
            </h2>
          </Reveal>
          <Reveal>
            <a href="/services/" className="group inline-flex items-center gap-2 rounded-full border border-ink/20 px-5 py-2.5 text-sm font-light text-ink transition-all duration-300 hover:border-brand hover:bg-brand hover:text-white">
              View All Services
              <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </Reveal>
        </div>

        <div className="border-t border-line">
          {services.items.map((s, i) => {
            const pills = megaServices.find((g) => g.group === s.group)?.items ?? [];
            return (
              <Reveal key={s.title} className="group border-b border-line">
                <div className="flex flex-col py-10 md:py-12 lg:flex-row lg:items-start">
                  <div className="flex shrink-0 items-start gap-6 lg:w-80 lg:pr-12 xl:w-96">
                    <span className="w-8 shrink-0 pt-1.5 text-xs font-light tracking-widest text-ink/45">0{i + 1}</span>
                    <h3 className="text-xl font-light leading-snug text-ink transition-colors duration-300 group-hover:text-brand md:text-2xl">{s.title}</h3>
                  </div>
                  <div className="mt-4 flex-1 pl-14 lg:mt-0 lg:px-8 lg:pl-8 xl:px-12">
                    <p className="max-w-xl text-base font-light leading-relaxed text-ink/70">{s.body}</p>
                    <ul className="mt-5 flex flex-wrap gap-1.5">
                      {pills.map((p) => (
                        <li key={p.title}>
                          <a href={`/services/${slugify(p.title)}/`} className="inline-flex h-7 items-center rounded-full border border-ink/20 px-2.5 text-xs text-ink/55 transition-colors hover:border-brand/50 hover:text-brand">
                            {p.title}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="hidden shrink-0 items-start pl-8 pt-1 lg:flex">
                    <a href={`/services/#${slugify(s.group)}`} aria-label={`Learn more about ${s.title}`} className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/20 text-ink/50 transition-all duration-300 hover:border-brand hover:bg-brand hover:text-white group-hover:border-brand group-hover:text-brand">
                      <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:rotate-45" />
                    </a>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
