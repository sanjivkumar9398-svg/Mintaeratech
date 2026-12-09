import type { Metadata } from "next";
import { breadcrumbSchema, personSchema } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import { pageMeta } from "@/lib/seo";
import { Check, UserRound } from "lucide-react";
import { LinkedinIcon } from "@/components/SocialIcons";
import { PageHero, Heading, CtaBand } from "@/components/page";
import { Reveal } from "@/components/ui";
import Faq from "@/components/Faq";
import { Process, Testimonials } from "@/components/SectionsMid";
import { about } from "@/content/company";
import { stats, site } from "@/content/site";

export const metadata: Metadata = pageMeta({
  title: "About Us: Software & AI Company in Jaipur",
  description: "Mintaera Technologies is a software, data and AI company in Jaipur, India. Meet our advisors, see how we work and why clients trust us with engineering and staffing.",
  path: "/about/",
  keywords: ["about Mintaera Technologies","IT company Jaipur","software company Jaipur Rajasthan","technology consultants India"],
});

export default function AboutPage() {
  return (
    <>
      <JsonLd data={[breadcrumbSchema([{ name: "About Us", path: "/about/" }]), ...about.advisors.map((a) => personSchema({ name: a.name, jobTitle: a.title, image: a.image }))]} />
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
        eyebrow="About Mintaera"
        title={about.hero.title}
        accent={about.hero.accent}
        intro={about.hero.intro}
        primary={{ label: "Book a Discovery Call", href: site.contactUrl }}
        secondary={{ label: "See Our Work", href: "/case-studies/" }}
      />

      {/* What we solve */}
      <section className="bg-white py-20 md:py-24">
        <div className="container">
          <Heading eyebrow="What we solve" title="We step in when" accent="the stakes are high." />
          <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {about.solve.map((s, i) => (
              <Reveal key={s} delay={i * 70} className="bg-white">
                <div className="flex h-full gap-3 p-7">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand"><Check size={14} /></span>
                  <p className="text-[15px] font-light leading-relaxed text-ink/75">{s}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Our story */}
      <section className="py-20 md:py-28">
        <div className="container grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <div className="lg:self-start">
            <Heading eyebrow="Our story" title={about.story.title} accent={about.story.accent} />
          </div>
          <Reveal className="space-y-5 lg:pt-12">
            {about.story.paragraphs.map((p) => (
              <p key={p} className="text-base font-light leading-relaxed text-ink/70 md:text-lg">{p}</p>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Who we are */}
      <section className="bg-white py-20 md:py-28">
        <div className="container">
          <Heading eyebrow="Who we are" title="We measure success by your outcomes," accent="not our output." />
          <div className="grid grid-cols-1 divide-y divide-line border-t border-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {about.pillars.map((p, i) => (
              <Reveal key={p.t} delay={i * 100} className="flex flex-col gap-4 py-10 first:pl-0 last:pr-0 sm:px-10">
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-ink/25 text-xs text-ink/50">0{i + 1}</span>
                <h3 className="text-xl font-light text-ink">{p.t}</h3>
                <p className="text-[15px] font-light leading-relaxed text-ink/65">{p.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* What we believe */}
      <section className="py-20 md:py-28">
        <div className="container">
          <Heading eyebrow="What we believe" title="Six values that shape" accent="every project." />
          <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {about.values.map((v, i) => (
              <Reveal key={v.t} delay={(i % 3) * 70} className="bg-white">
                <div className="group h-full p-8 transition-colors hover:bg-brand-50/60">
                  <span className="font-logo text-4xl font-semibold text-brand-200 transition-colors group-hover:text-brand">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-5 text-lg font-light text-ink">{v.t}</h3>
                  <p className="mt-2 text-sm font-light leading-relaxed text-ink/60">{v.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Advisors */}
      <section data-header="dark" className="relative overflow-hidden bg-ink-900 py-20 text-white md:py-28">
        <div className="grid-lines absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
        <div className="container relative">
          <Heading eyebrow="Our advisors" title="Guided by people" accent="who have done it before." dark />
          <div className="grid gap-6 md:grid-cols-2">
            {about.advisors.map((a, i) => (
              <Reveal key={i} delay={i * 100}>
                <article className="group flex h-full flex-col gap-7 rounded-3xl border border-white/10 bg-white/[0.04] p-6 transition-colors hover:border-brand/40 hover:bg-white/[0.06] sm:flex-row sm:items-center md:p-8">
                  <div className="relative aspect-square w-36 shrink-0 overflow-hidden rounded-full bg-gradient-to-br from-[#14403A] to-[#0B8478] ring-2 ring-brand/50 ring-offset-4 ring-offset-[#0F2A26] transition-shadow group-hover:ring-brand sm:w-44 lg:w-48">
                    <UserRound className="absolute left-1/2 top-1/2 h-1/2 w-1/2 -translate-x-1/2 -translate-y-1/2 text-white/25" strokeWidth={1} />
                    <div
                      className="absolute inset-0 bg-cover bg-center transition duration-700 group-hover:scale-105"
                      style={{ backgroundImage: `url(${a.image})` }}
                      role="img"
                      aria-label={a.name}
                    />
                  </div>
                  <div className="flex flex-1 flex-col">
                    <p className="text-xs uppercase tracking-[0.18em] text-brand-300">Advisor</p>
                    <h3 className="mt-3 text-2xl font-light text-white">{a.name}</h3>
                    <p className="mt-1 text-sm text-white/60">{a.title}</p>
                    {a.bio && <p className="mt-5 text-[15px] font-light leading-relaxed text-white/65">{a.bio}</p>}
                    {a.linkedin && (
                      <a
                        href={a.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${a.name} on LinkedIn`}
                        className="mt-6 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/70 transition hover:border-brand hover:bg-brand hover:text-white"
                      >
                        <LinkedinIcon size={15} />
                      </a>
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* How we work */}
      <div className="bg-white">
        <Process />
      </div>

      {/* At scale */}
      <section className="py-20">
        <div className="container">
          <Heading eyebrow="Trusted at scale" title="Delivering for clients" accent="around the world." />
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

      <Testimonials />

      {/* FAQ */}
      <section id="faq" className="scroll-mt-24 bg-white py-20 md:py-28">
        <div className="container grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Heading eyebrow="FAQ" title="Common questions" accent="about Mintaera." />
          </div>
          <Faq items={about.faqs} />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
