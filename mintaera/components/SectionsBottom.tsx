import { ArrowRight, ArrowUpRight, Award, Star, Mail, Phone, MapPin, Landmark, ShieldCheck, HeartPulse, ShoppingBag, Factory, Truck, Building2 } from "lucide-react";
import { Logo, Reveal, SectionHead } from "./ui";
import ContactForm from "./ContactForm";
import Faq from "./Faq";
import { about } from "@/content/company";
import { slugify } from "@/content/services";
import NewsletterForm from "./NewsletterForm";
import { LinkedinIcon, XIcon, InstagramIcon } from "./SocialIcons";
import { industries, insights, contact, footer, site, megaServices, megaIndustries } from "@/content/site";

const indIcons = [Landmark, ShieldCheck, HeartPulse, ShoppingBag, Factory, Truck, Building2];

export function Industries() {
  return (
    <section id="industries" className="py-20 md:py-28">
      <div className="container">
        <SectionHead eyebrow="Where we operate" title="Deep experience in" accent="the industries that matter." />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {industries.map((ind, i) => {
            const Icon = indIcons[i % indIcons.length];
            return (
              <Reveal key={ind.name} delay={(i % 4) * 80}>
                <a href={`/industries/${slugify(ind.name)}/`} className="card card-hover group block h-full p-7">
                  <Icon size={26} strokeWidth={1.4} className="text-brand" />
                  <h3 className="mt-5 text-lg font-normal text-ink">{ind.name}</h3>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {ind.tags.map((t) => (
                      <span key={t} className="rounded-full bg-brand-50 px-2.5 py-1 text-[11px] text-brand-700">{t}</span>
                    ))}
                  </div>
                </a>
              </Reveal>
            );
          })}
          <Reveal delay={240}>
            <a href="#contact" className="group flex h-full flex-col justify-between rounded-2xl bg-ink-900 p-7 text-white transition hover:bg-ink-800">
              <p className="text-lg font-light">Don’t see your industry?</p>
              <span className="mt-6 inline-flex items-center gap-1.5 text-sm text-brand-300">
                Let’s talk <ArrowRight size={14} className="transition group-hover:translate-x-1" />
              </span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Insights() {
  return (
    <section id="insights" className="py-20 md:py-28">
      <div className="container">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead eyebrow="Latest insights" title="Ideas for leaders who" accent="choose to grow." />
          <Reveal>
            <a href="/insights/" className="flex items-center gap-1.5 text-sm font-medium text-brand">View all insights <ArrowRight size={15} /></a>
          </Reveal>
        </div>
        <div className="mt-14 grid gap-5 lg:grid-cols-2">
          <Reveal>
            <a href={`/insights/${insights.featured.slug}/`} className="group relative flex h-full min-h-[380px] flex-col justify-end overflow-hidden rounded-2xl p-8 text-white md:p-10"
              style={{ background: "linear-gradient(to top, rgba(11,36,32,.97) 0%, rgba(11,36,32,.7) 50%, rgba(11,36,32,.35) 100%), linear-gradient(135deg,#0E9C8E,#0B2420)" }}>
              <div className="grid-lines absolute inset-0" />
              <div className="absolute -right-10 -top-10 h-64 w-64 rounded-full bg-brand/40 blur-[80px] transition group-hover:bg-brand/60" />
              <div className="relative">
                <span className="rounded-full bg-white/15 px-3 py-1 text-xs backdrop-blur">{insights.featured.category}</span>
                <h3 className="mt-5 max-w-lg text-2xl font-light leading-snug md:text-3xl">{insights.featured.title}</h3>
                <p className="mt-3 max-w-lg text-sm font-light text-white/60">{insights.featured.excerpt}</p>
                <p className="mt-6 flex items-center gap-2 text-sm text-brand-300">
                  {insights.featured.read} <ArrowUpRight size={15} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </p>
              </div>
            </a>
          </Reveal>
          <div className="grid gap-4">
            {insights.more.map((p, i) => (
              <Reveal key={p.title} delay={i * 80}>
                <a href={`/insights/${p.slug}/`} className="card card-hover group flex items-center justify-between gap-6 p-6">
                  <div>
                    <p className="text-xs text-brand">{p.category} · <span className="text-ink/40">{p.read}</span></p>
                    <h4 className="mt-2 text-base font-normal text-ink">{p.title}</h4>
                  </div>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line text-ink/50 transition group-hover:border-brand group-hover:bg-brand group-hover:text-white">
                    <ArrowUpRight size={16} />
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function HomeFaq() {
  return (
    <section id="faq" className="scroll-mt-24 bg-white py-20 md:py-28">
      <div className="container grid gap-12 lg:grid-cols-[1fr_1.6fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHead eyebrow="FAQ" title="Questions," accent="answered." />
          <Reveal className="mt-6">
            <p className="max-w-sm text-[15px] font-light leading-relaxed text-ink/60">
              Can’t find what you’re looking for? Our team is happy to help.
            </p>
            <a href="/contact/" className="btn-primary mt-7">Ask us anything <ArrowRight size={16} /></a>
          </Reveal>
        </div>
        <Reveal>
          <Faq items={about.faqs} />
        </Reveal>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" data-header="dark" className="relative overflow-hidden bg-ink-900 py-20 text-white md:py-28">
      <div className="absolute -left-40 top-0 h-[500px] w-[500px] rounded-full bg-brand/20 blur-[140px]" />
      <div className="container relative grid gap-14 lg:grid-cols-2">
        <div>
          <SectionHead eyebrow={contact.eyebrow} title={contact.title} accent={contact.titleAccent} dark>
            <p className="mt-6 max-w-md text-[15px] font-light leading-relaxed text-white/60">{contact.body}</p>
          </SectionHead>
          <Reveal className="mt-10 space-y-4">
            <a href={`mailto:${site.email}`} className="flex items-center gap-3 text-white/80 transition hover:text-brand-300">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5"><Mail size={17} /></span>{site.email}
            </a>
            {site.phone && (
              <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="flex items-center gap-3 text-white/80 transition hover:text-brand-300">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5"><Phone size={17} /></span>{site.phone}
              </a>
            )}
            <p className="flex items-start gap-3 text-white/80">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/5"><MapPin size={17} /></span><span className="max-w-sm pt-2 leading-relaxed">{site.address}</span>
            </p>
          </Reveal>
          <Reveal className="mt-8 flex gap-3">
            {[
              { Icon: LinkedinIcon, href: site.socials.linkedin, label: "LinkedIn" },
              { Icon: XIcon, href: site.socials.x, label: "X" },
              { Icon: InstagramIcon, href: site.socials.instagram, label: "Instagram" },
            ].map(({ Icon, href, label }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={`Mintaera on ${label}`} className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white/70 transition-all duration-300 hover:border-brand hover:bg-brand hover:text-white">
                <Icon size={16} />
              </a>
            ))}
          </Reveal>
          <Reveal className="mt-12">
            <figure className="border-l-2 border-brand pl-7">
              <blockquote className="text-lg font-light leading-relaxed text-white/85 md:text-xl">
                “{contact.testimonial.quote}”
              </blockquote>
              <figcaption className="mt-6">
                <p className="text-[15px] text-white">{contact.testimonial.name}</p>
                <p className="text-sm font-light text-white/45">{contact.testimonial.role}</p>
              </figcaption>
            </figure>
          </Reveal>
        </div>
        <Reveal delay={120}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  const svc = (t: string) => ({ t, h: `/services/${slugify(t)}/` });
  const cols = [
    { title: "Engineering", links: megaServices[0].items.map((i) => svc(i.title)) },
    { title: "Data & AI", links: megaServices[1].items.map((i) => svc(i.title)) },
    { title: "Consulting & Optimization", links: [...megaServices[2].items, ...megaServices[3].items].slice(0, 7).map((i) => svc(i.title)) },
    {
      title: "Company",
      links: [
        { t: "About Us", h: "/about/" },
        { t: "Case Studies", h: "/case-studies/" },
        { t: "Insights", h: "/insights/" },
        { t: "Careers", h: "/careers/" },
        { t: "Contact Us", h: "/contact/" },
      ],
    },
    { title: "Industries", links: megaIndustries.map((i) => ({ t: i.title, h: `/industries/${slugify(i.title)}/` })) },
  ];
  const socials = [
    { Icon: LinkedinIcon, href: site.socials.linkedin, label: "LinkedIn" },
    { Icon: XIcon, href: site.socials.x, label: "X" },
    { Icon: InstagramIcon, href: site.socials.instagram, label: "Instagram" },
  ];
  return (
    <footer data-header="dark" className="relative overflow-hidden border-t border-white/10 bg-[#081B18] text-white">
      {/* dotted world map */}
      <div
        className="pointer-events-none absolute inset-0 bg-contain bg-center bg-no-repeat opacity-[0.07]"
        style={{ backgroundImage: "url(/world-dots.webp)" }}
        aria-hidden
      />

      <div className="container relative">
        {/* top: brand + newsletter */}
        <div className="grid gap-12 border-b border-white/10 py-16 md:py-20 lg:grid-cols-2">
          <div>
            <Logo dark className="text-[34px]" />
            <p className="mt-6 max-w-sm text-[15px] font-light leading-relaxed text-white/60">{footer.blurb}</p>
            <div className="mt-7 flex gap-3">
              {socials.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white/70 transition-all duration-300 hover:border-brand hover:bg-brand hover:text-white"
                >
                  <Icon size={17} />
                </a>
              ))}
            </div>
          </div>
          <div className="lg:pl-12">
            <p className="text-xs uppercase tracking-[0.22em] text-white/45">Newsletter</p>
            <p className="mt-3 text-lg font-light text-white">{footer.newsletter}</p>
            <div className="mt-6 max-w-md">
              <NewsletterForm />
            </div>
          </div>
        </div>

        {/* link columns */}
        <div className="grid grid-cols-2 gap-x-8 gap-y-12 py-16 sm:grid-cols-3 lg:grid-cols-5 [&>*]:min-w-0">
          {cols.map((c) => (
            <div key={c.title}>
              <p className="text-xs uppercase tracking-[0.14em] text-white/45 lg:min-h-[2.6em] xl:min-h-0 xl:whitespace-nowrap">{c.title}</p>
              <ul className="mt-6 space-y-3.5">
                {c.links.map((l) => (
                  <li key={l.t}>
                    <a href={l.h} className="text-[15px] font-light text-white/75 transition-colors hover:text-brand-300">{l.t}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* bottom bar */}
        <div className="flex flex-col gap-4 border-t border-white/10 py-8 text-sm font-light text-white/40 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-x-8 gap-y-2">
            <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
            <a href="/privacy/" className="transition hover:text-white">Privacy Policy</a>
            <a href="/terms/" className="transition hover:text-white">Terms of Service</a>
          </div>
          <p className="flex items-center gap-2 whitespace-nowrap text-[11px] sm:text-sm"><MapPin size={14} className="shrink-0 text-brand-300" />{site.addressShort}</p>
        </div>
      </div>
    </footer>
  );
}
