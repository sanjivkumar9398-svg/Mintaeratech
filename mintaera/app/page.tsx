import { Hero, Stats, Clients, Audience, Services } from "@/components/SectionsTop";
import { about } from "@/content/company";
import { faqSchema } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import { CaseStudies, Testimonials, Process, Why } from "@/components/SectionsMid";
import { Industries, Insights, HomeFaq, Contact } from "@/components/SectionsBottom";

export default function Home() {
  return (
    <>
      <JsonLd data={faqSchema(about.faqs)} />
        <Hero />
        <Stats />
        <Clients />
        <Audience />
        <Services />
        <CaseStudies />
        <Testimonials />
        <Process />
        <Why />
        <Industries />
        <Insights />
        <HomeFaq />
        <Contact />
    </>
  );
}
