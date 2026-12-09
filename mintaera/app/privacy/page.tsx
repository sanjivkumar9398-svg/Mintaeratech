import type { Metadata } from "next";
import { breadcrumbSchema } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/page";

export const metadata: Metadata = pageMeta({ title: "Privacy Policy", description: "Privacy Policy for the Mintaera Technologies website and services.", path: "/privacy/" });

// ⚠ Template text: have this reviewed by your legal advisor before going live.
const sections = [
  { h: "Who we are", p: "Mintaera Technologies (operated by Mintaera Consulting LLP), 115/116 Ajmer Road, Parshvanth Colony, Jaipur, RJ 302019, India. Contact: business@mintaeratech.com." },
  { h: "Information we collect", p: "Details you share through our forms (such as name, work email, company and message), and basic usage data such as pages visited and device type." },
  { h: "How we use it", p: "To reply to enquiries, provide our services, send newsletters you subscribe to, and improve our website." },
  { h: "Sharing", p: "We do not sell personal data. We share it only with trusted service providers who help us run our business, under appropriate agreements." },
  { h: "Retention", p: "We keep personal data only as long as needed for the purposes above or as required by law." },
  { h: "Your rights", p: "You can ask to access, correct or delete your personal data, or unsubscribe at any time, by emailing business@mintaeratech.com." },
  { h: "Cookies", p: "We may use essential and analytics cookies. You can control cookies through your browser settings." },
  { h: "Changes", p: "We may update this policy from time to time. The latest version will always be on this page." },
];

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Privacy Policy", path: "/privacy/" }])} />
      <PageHero crumbs={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]} eyebrow="Legal" title="Privacy Policy" intro="Last updated: [date]" />
      <section className="bg-white py-16 md:py-24">
        <div className="container max-w-3xl">
          {sections.map((s) => (
            <div key={s.h} className="mb-10">
              <h2 className="text-2xl font-light text-ink">{s.h}</h2>
              <p className="mt-3 text-[16px] font-light leading-[1.8] text-ink/70">{s.p}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
