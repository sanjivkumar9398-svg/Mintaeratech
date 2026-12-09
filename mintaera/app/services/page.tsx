import type { Metadata } from "next";
import { breadcrumbSchema } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import { pageMeta } from "@/lib/seo";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PageHero, Heading, ProcessSteps, CtaBand } from "@/components/page";
import { Reveal } from "@/components/ui";
import { services, megaServices, process } from "@/content/site";
import { slugify } from "@/content/services";

export const metadata: Metadata = pageMeta({
  title: "Software Development, AI, Data & IT Staffing Services",
  description: "Explore Mintaera services: custom software, web and mobile apps, cloud and DevOps, AI and generative AI, data engineering, Power BI, IT staff augmentation, dedicated teams and QA.",
  path: "/services/",
  keywords: ["software development services","AI development services","data engineering services","Power BI consulting","IT staff augmentation","dedicated development team","cloud and DevOps services"],
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Services", path: "/services/" }])} />
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
        eyebrow="Our capabilities"
        title="Four disciplines."
        accent="One standard of delivery."
        intro="From AI and data to engineering, expert teams and optimization, every engagement is led by senior people and measured by the outcomes it delivers."
      />

      <section className="bg-white py-20 md:py-28">
        <div className="container">
          <div className="border-t border-line">
            {services.items.map((s, i) => {
              const group = megaServices.find((g) => g.group === s.group)!;
              return (
                <Reveal key={s.title} className="group border-b border-line">
                  <div id={slugify(s.group)} className="scroll-mt-28 py-12 md:py-16">
                    <div className="flex flex-col gap-6 lg:flex-row lg:gap-12">
                      <div className="flex shrink-0 items-start gap-6 lg:w-96">
                        <span className="w-8 shrink-0 pt-2 text-xs font-light tracking-widest text-ink/45">0{i + 1}</span>
                        <div>
                          <h2 className="text-2xl font-light leading-snug text-ink transition-colors group-hover:text-brand md:text-3xl">{s.title}</h2>
                          <p className="mt-4 text-[15px] font-light leading-relaxed text-ink/65">{s.body}</p>
                        </div>
                      </div>
                      <ul className="grid flex-1 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
                        {group.items.map((it) => (
                          <li key={it.title} className="bg-white">
                            <a href={`/services/${slugify(it.title)}/`} className="group/i flex h-full items-start justify-between gap-4 p-6 transition-colors hover:bg-brand-50/60">
                              <span>
                                <span className="block text-[15px] text-ink transition-colors group-hover/i:text-brand">{it.title}</span>
                                <span className="mt-1 block text-sm font-light leading-relaxed text-ink/55">{it.desc}</span>
                              </span>
                              <ArrowUpRight size={16} className="mt-1 shrink-0 text-ink/30 transition-all group-hover/i:rotate-45 group-hover/i:text-brand" />
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container">
          <Heading
            eyebrow={process.eyebrow}
            title={process.title}
            accent={process.titleAccent}
            action={<a href="/contact/" className="btn-primary">Start a project <ArrowRight size={16} /></a>}
          />
          <ProcessSteps steps={process.steps.map((p) => ({ t: p.title, d: p.body }))} />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
