import type { Metadata } from "next";
import { breadcrumbSchema } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import { pageMeta } from "@/lib/seo";
import { Mail, MapPin, CalendarDays, ArrowUpRight } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import { Reveal } from "@/components/ui";
import { LinkedinIcon, XIcon, InstagramIcon } from "@/components/SocialIcons";
import { site } from "@/content/site";

export const metadata: Metadata = pageMeta({
  title: "Contact Us: Hire Developers or Start a Project",
  description: "Talk to Mintaera about custom software, AI, data or hiring dedicated developers. Email business@mintaeratech.com or send your brief; we reply within one business day.",
  path: "/contact/",
  keywords: ["contact Mintaera","hire developers India","software development quote","AI consulting enquiry","staff augmentation enquiry"],
});

export default function ContactPage() {
  const socials = [
    { Icon: LinkedinIcon, href: site.socials.linkedin, label: "LinkedIn" },
    { Icon: XIcon, href: site.socials.x, label: "X" },
    { Icon: InstagramIcon, href: site.socials.instagram, label: "Instagram" },
  ];
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Contact", path: "/contact/" }])} />
    <section data-header="dark" className="relative overflow-hidden bg-ink-900 pb-24 pt-32 text-white md:pt-40">
      <div className="absolute inset-0 bg-cover bg-center opacity-60" style={{ backgroundImage: "url(/hero/hero-silk.webp)" }} />
      <div className="absolute inset-0" style={{ background: "linear-gradient(105deg, #0B2420 0%, rgba(11,36,32,.92) 45%, rgba(11,36,32,.7) 100%)" }} />
      <div className="container relative grid gap-14 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <p className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-brand-300">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-300" /> Get in touch
          </p>
          <h1 className="mt-5 text-4xl font-light leading-[1.1] md:text-6xl">
            Tell us what <span className="text-brand-300">you’re building.</span>
          </h1>
          <p className="mt-6 max-w-md text-base font-light leading-relaxed text-white/65">
            Share a few details and a senior member of our team will reply within one business day with honest next steps.
          </p>

          <Reveal className="mt-12">
            <p className="text-xs uppercase tracking-[0.2em] text-white/40">Direct contact</p>
            <div className="mt-6 space-y-5">
              <a href={`mailto:${site.email}`} className="flex items-center gap-4 text-white/85 transition hover:text-brand-300">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/5"><Mail size={18} /></span>
                {site.email}
              </a>
              <a href={site.bookingUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 text-white/85 transition hover:text-brand-300">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/5"><CalendarDays size={18} /></span>
                Book a 30-minute call <ArrowUpRight size={15} />
              </a>
              <p className="flex items-start gap-4 text-white/85">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/5"><MapPin size={18} /></span>
                <span className="pt-2.5">{site.address}</span>
              </p>
            </div>
            <div className="mt-8 flex gap-3">
              {socials.map(({ Icon, href, label }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white/70 transition-all hover:border-brand hover:bg-brand hover:text-white">
                  <Icon size={17} />
                </a>
              ))}
            </div>
          </Reveal>
        </div>
        <Reveal delay={120}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
    </>
  );
}
