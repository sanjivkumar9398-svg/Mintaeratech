import { Hero, Stats, Clients, Audience, Services } from "@/components/SectionsTop";
import { CaseStudies, Testimonials, Process, Why } from "@/components/SectionsMid";
import { Industries, Insights, HomeFaq, Contact } from "@/components/SectionsBottom";

export default function Home() {
  return (
    <>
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
