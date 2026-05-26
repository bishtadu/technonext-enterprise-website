import type { Metadata } from "next";
import { Reveal } from "@/components/motion-primitives";
import { ButtonLink, SectionHeading } from "@/components/ui-primitives";
import { industries, site } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Industries",
  description: "Technonext serves logistics, freight, aviation, OTA, ecommerce, courier, food delivery, and enterprise operations teams.",
  alternates: { canonical: `${site.siteUrl}/industries` }
};

export default function IndustriesPage() {
  return (
    <>
      <section className="section-y bg-paper control-grid">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Industries"
            title="Built for industries where operations, software, and speed meet."
            text="The site positions each industry around operational pain, platform opportunity, and a clear route to consultation."
          />
          <div className="mt-8">
            <ButtonLink href="/contact">Plan an Industry Solution</ButtonLink>
          </div>
        </div>
      </section>
      <section className="section-y bg-white">
        <div className="container-shell grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {industries.map((industry, index) => {
            const Icon = industry.icon;
            return (
              <Reveal key={industry.name} delay={index * 0.04}>
                <article className="enterprise-card h-full p-6">
                  <Icon className="text-orange" size={30} />
                  <h2 className="mt-5 text-2xl font-semibold text-deep-blue">{industry.name}</h2>
                  <p className="mt-3 text-sm leading-7 text-muted">{industry.text}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>
    </>
  );
}
