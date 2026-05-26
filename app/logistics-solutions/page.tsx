import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/motion-primitives";
import { ButtonLink, SectionHeading } from "@/components/ui-primitives";
import { logisticsSolutions, site } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Logistics Solutions",
  description: "Modern logistics software solutions for freight control towers, courier routing, warehouse operations, dispatch, tracking, and analytics.",
  alternates: { canonical: `${site.siteUrl}/logistics-solutions` }
};

export default function LogisticsSolutionsPage() {
  return (
    <>
      <section className="section-y dark-grid text-white">
        <div className="container-shell max-w-4xl">
          <span className="eyebrow">Logistics solutions</span>
          <h1 className="mt-4 text-balance text-4xl font-semibold leading-tight sm:text-6xl">
            Build the digital operating layer for freight, courier, and supply chain teams.
          </h1>
          <p className="mt-5 text-lg leading-8 text-white/72">
            Replace fragmented spreadsheets, manual follow-ups, and disconnected portals with one operational platform.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/contact">Book a Consultation</ButtonLink>
            <ButtonLink href="/freight-technology" variant="secondary">Explore Freight Tech</ButtonLink>
          </div>
        </div>
      </section>
      <section className="section-y bg-paper">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Solution modules"
            title="Designed around the jobs logistics teams perform every day."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {logisticsSolutions.map((solution, index) => {
              const Icon = solution.icon;
              return (
                <Reveal key={solution.title} delay={index * 0.05}>
                  <article className="enterprise-card h-full p-6">
                    <Icon className="text-orange" size={30} />
                    <h2 className="mt-5 text-xl font-bold text-deep-blue">{solution.title}</h2>
                    <p className="mt-3 text-sm leading-6 text-muted">{solution.description}</p>
                    <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-deep-blue">
                      Map workflow <ArrowRight size={15} />
                    </span>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
