import type { Metadata } from "next";
import { BadgeCheck } from "lucide-react";
import { Reveal } from "@/components/motion-primitives";
import { ButtonLink, SectionHeading } from "@/components/ui-primitives";
import { services, site } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Services",
  description: "Explore Technonext services across custom software, logistics platforms, AI, DevOps, UI/UX, QA, cybersecurity, and dedicated teams.",
  alternates: { canonical: `${site.siteUrl}/services` }
};

export default function ServicesPage() {
  return (
    <>
      <section className="section-y bg-paper control-grid">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Services"
            title="Enterprise software capabilities organized around business outcomes."
            text="Each service can stand alone or combine into a full product delivery program for logistics, commerce, travel, and operations teams."
          />
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/contact">Book a Consultation</ButtonLink>
            <ButtonLink href="/software-development" variant="secondary">Software Development</ButtonLink>
          </div>
        </div>
      </section>
      <section className="section-y bg-white">
        <div className="container-shell grid gap-5 md:grid-cols-2">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Reveal key={service.slug} delay={index * 0.03}>
                <article id={service.slug} className="enterprise-card h-full p-6">
                  <div className="flex items-start gap-4">
                    <span className="grid size-12 shrink-0 place-items-center rounded bg-deep-blue text-orange">
                      <Icon size={23} />
                    </span>
                    <div>
                      <h2 className="text-2xl font-semibold text-deep-blue">{service.title}</h2>
                      <p className="mt-3 text-sm leading-7 text-muted">{service.description}</p>
                    </div>
                  </div>
                  <div className="mt-6 grid gap-3 sm:grid-cols-3">
                    {service.bullets.map((bullet) => (
                      <span key={bullet} className="flex items-center gap-2 rounded bg-paper px-3 py-2 text-sm font-semibold text-deep-blue">
                        <BadgeCheck size={16} className="text-orange" />
                        {bullet}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>
    </>
  );
}
