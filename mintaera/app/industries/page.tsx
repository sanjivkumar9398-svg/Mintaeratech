import type { Metadata } from "next";
import { breadcrumbSchema } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import { pageMeta } from "@/lib/seo";
import { ArrowUpRight } from "lucide-react";
import { PageHero, CtaBand } from "@/components/page";
import { Reveal } from "@/components/ui";
import { industryDetails } from "@/content/industries";
import { slugify } from "@/content/services";

export const metadata: Metadata = pageMeta({
  title: "Industries: Fintech, Insurance, Healthcare & More",
  description: "Software, data and AI solutions for fintech, BFSI, insurance, healthcare, retail and eCommerce, manufacturing, logistics and real estate. Industry-specific technology services from Mintaera.",
  path: "/industries/",
  keywords: ["industry software solutions","fintech software development","insurance software development","healthcare software development","manufacturing analytics","logistics software"],
});

export default function IndustriesPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Industries", path: "/industries/" }])} />
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Industries" }]}
        eyebrow="Industry expertise"
        title="Seven industries."
        accent="Deep domain knowledge."
        intro="We bring the technology and the context. Our teams understand the regulations, systems and customers that shape each industry we work in."
      />
      <section className="bg-white py-20 md:py-28">
        <div className="container">
          <div className="border-t border-line">
            {industryDetails.map((ind, i) => (
              <Reveal key={ind.name} className="border-b border-line">
                <a href={`/industries/${slugify(ind.name)}/`} className="group flex flex-col gap-6 py-10 md:py-12 lg:flex-row lg:items-start">
                  <div className="flex shrink-0 items-start gap-6 lg:w-80 xl:w-96">
                    <span className="w-8 shrink-0 pt-2 text-xs font-light tracking-widest text-ink/45">{String(i + 1).padStart(2, "0")}</span>
                    <h2 className="text-2xl font-light text-ink transition-colors group-hover:text-brand md:text-3xl">{ind.name}</h2>
                  </div>
                  <div className="flex-1 pl-14 lg:pl-0">
                    <p className="max-w-xl text-base font-light leading-relaxed text-ink/65">{ind.intro}</p>
                    <ul className="mt-5 flex flex-wrap gap-1.5">
                      {ind.offers.map((o) => (
                        <li key={o.t} className="inline-flex h-7 items-center rounded-full border border-ink/20 px-2.5 text-xs text-ink/55">{o.t}</li>
                      ))}
                    </ul>
                  </div>
                  <span className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full border border-ink/20 text-ink/50 transition-all duration-300 group-hover:border-brand group-hover:bg-brand group-hover:text-white lg:flex">
                    <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:rotate-45" />
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CtaBand title="Don’t see your industry?" accent="Let’s talk." text="Our process works anywhere software drives revenue. Tell us about your business and we’ll show you what’s possible." />
    </>
  );
}
