import type { Metadata } from "next";
import { pageMeta, articleSchema, breadcrumbSchema, isoDate } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { PageHero, CtaBand } from "@/components/page";
import { Reveal } from "@/components/ui";
import { articles, findArticle } from "@/content/insights";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const slug = (await params).slug;
  const a = findArticle(slug);
  if (!a) return { title: "Insights" };
  return pageMeta({
    title: a.title,
    description: a.excerpt,
    path: `/insights/${slug}/`,
    type: "article",
    publishedTime: isoDate(a.date),
    keywords: [a.category, `${a.category} insights`, "technology leadership", "Mintaera insights"],
  });
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const a = findArticle((await params).slug);
  if (!a) notFound();
  const more = articles.filter((x) => x.slug !== a.slug).slice(0, 3);
  return (
    <>
      <JsonLd
        data={[
          articleSchema({ title: a.title, description: a.excerpt, path: `/insights/${a.slug}/`, date: isoDate(a.date) }),
          breadcrumbSchema([{ name: "Insights", path: "/insights/" }, { name: a.title, path: `/insights/${a.slug}/` }]),
        ]}
      />
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Insights", href: "/insights/" }, { label: a.category }]}
        eyebrow={`${a.category} · ${a.date} · ${a.read}`}
        title={a.title}
        intro={a.excerpt}
      />
      <article className="bg-white py-16 md:py-24">
        <div className="container grid gap-12 lg:grid-cols-[220px_1fr]">
          <aside className="hidden lg:block">
            <div className="sticky top-28">
              <p className="text-xs uppercase tracking-[0.18em] text-ink/40">In this article</p>
              <ul className="mt-4 space-y-3 border-l border-line pl-4">
                {a.body.map((s, i) => (
                  <li key={s.h}><a href={`#s${i}`} className="text-sm font-light text-ink/60 transition hover:text-brand">{s.h}</a></li>
                ))}
              </ul>
            </div>
          </aside>
          <div className="max-w-2xl">
            {a.body.map((s, i) => (
              <Reveal key={s.h} className="mb-12 last:mb-0">
                <h2 id={`s${i}`} className="scroll-mt-28 text-2xl font-light text-ink md:text-3xl">{s.h}</h2>
                {s.p.map((p) => (
                  <p key={p} className="mt-4 text-[17px] font-light leading-[1.8] text-ink/75">{p}</p>
                ))}
              </Reveal>
            ))}
          </div>
        </div>
      </article>
      <section className="py-20">
        <div className="container">
          <p className="text-sm uppercase tracking-wider text-ink/50">Keep reading</p>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {more.map((m) => (
              <a key={m.slug} href={`/insights/${m.slug}/`} className="card card-hover group flex h-full flex-col p-7">
                <p className="text-xs text-brand">{m.category} · <span className="text-ink/40">{m.read}</span></p>
                <h3 className="mt-3 flex-1 text-lg font-light leading-snug text-ink group-hover:text-brand">{m.title}</h3>
                <ArrowUpRight size={16} className="mt-5 text-ink/40 transition-all group-hover:rotate-45 group-hover:text-brand" />
              </a>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
