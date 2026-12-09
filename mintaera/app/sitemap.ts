import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";
import { serviceDetails, slugify } from "@/content/services";
import { industryDetails, industrySlug } from "@/content/industries";
import { caseStudies } from "@/content/caseStudies";
import { articles } from "@/content/insights";

export const dynamic = "force-static";

/** sitemap.xml: every page, so Google and Bing can find and index them. */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const u = (path: string, priority: number, changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] = "monthly") => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency,
    priority,
  });
  return [
    u("/", 1, "weekly"),
    u("/services/", 0.9),
    ...serviceDetails.map((s) => u(`/services/${slugify(s.title)}/`, 0.9)),
    u("/industries/", 0.8),
    ...industryDetails.map((i) => u(`/industries/${industrySlug(i.name)}/`, 0.8)),
    u("/case-studies/", 0.8),
    ...caseStudies.map((c) => u(`/case-studies/${c.slug}/`, 0.7)),
    u("/insights/", 0.7, "weekly"),
    ...articles.map((a) => u(`/insights/${a.slug}/`, 0.6)),
    u("/about/", 0.7),
    u("/careers/", 0.6, "weekly"),
    u("/contact/", 0.8),
    u("/privacy/", 0.2, "yearly"),
    u("/terms/", 0.2, "yearly"),
  ];
}
