import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { Reveal } from "@/components/motion-primitives";
import { ButtonLink, SectionHeading } from "@/components/ui-primitives";
import { freightModules, site } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Freight Technology",
  description: "Freight technology systems for shipment visibility, booking, rate management, compliance, carrier portals, and analytics.",
  alternates: { canonical: `${site.siteUrl}/freight-technology` }
};

export default function FreightTechnologyPage() {
  return (
    <>
      <section className="section-y dark-grid text-white">
        <div className="container-shell max-w-4xl">
          <span className="eyebrow">Freight technology</span>
          <h1 className="mt-4 text-balance text-4xl font-semibold leading-tight sm:text-6xl">
            Freight platforms for visibility, speed, compliance, and better decisions.
          </h1>
          <p className="mt-5 text-lg leading-8 text-white/72">
            Give operations, customers, carriers, and leadership one trustworthy system for the freight lifecycle.
          </p>
          <div className="mt-8">
            <ButtonLink href="/contact">Discuss Freight Platform</ButtonLink>
          </div>
        </div>
      </section>
      <section className="section-y bg-white">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Core modules"
            title="A modular foundation for air, ocean, road, and multimodal freight workflows."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {freightModules.map((module, index) => (
              <Reveal key={module} delay={index * 0.03}>
                <div className="enterprise-card flex h-full items-start gap-3 p-5">
                  <CheckCircle2 className="mt-0.5 shrink-0 text-orange" size={20} />
                  <span className="font-semibold text-deep-blue">{module}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
