import type { Metadata } from "next";
import { Code2, DatabaseZap, MonitorSmartphone, ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/motion-primitives";
import { ButtonLink, SectionHeading } from "@/components/ui-primitives";
import { site } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Software Development",
  description: "Custom enterprise software development for SaaS platforms, ERP systems, mobile apps, APIs, modernization, and product engineering.",
  alternates: { canonical: `${site.siteUrl}/software-development` }
};

export default function SoftwareDevelopmentPage() {
  const capabilities = [
    ["Enterprise platforms", "SaaS, ERP, portals, dashboards, and workflow systems built with maintainability in mind.", Code2],
    ["API and integrations", "Clean contracts for ERP, CRM, payment, logistics, analytics, and legacy system integrations.", DatabaseZap],
    ["Product experience", "Responsive web and mobile interfaces designed for high-frequency operational users.", MonitorSmartphone],
    ["Quality and security", "Testing, release governance, access control, validation, and production hardening.", ShieldCheck]
  ];

  return (
    <>
      <section className="section-y bg-paper control-grid">
        <div className="container-shell max-w-4xl">
          <span className="eyebrow">Software development</span>
          <h1 className="mt-4 text-balance text-4xl font-semibold leading-tight text-deep-blue sm:text-6xl">
            Custom software for enterprise workflows that need to scale.
          </h1>
          <p className="mt-5 text-lg leading-8 text-muted">
            Build modern platforms from discovery to production using strong architecture, design systems, testing, DevOps, and product delivery discipline.
          </p>
          <div className="mt-8">
            <ButtonLink href="/contact">Start a Project</ButtonLink>
          </div>
        </div>
      </section>
      <section className="section-y bg-white">
        <div className="container-shell">
          <SectionHeading eyebrow="Capabilities" title="The engineering foundation behind premium enterprise experiences." />
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {capabilities.map(([title, text, Icon], index) => {
              const SafeIcon = Icon as typeof Code2;
              return (
                <Reveal key={title as string} delay={index * 0.05}>
                  <article className="enterprise-card h-full p-6">
                    <SafeIcon className="text-orange" size={28} />
                    <h2 className="mt-4 text-2xl font-semibold text-deep-blue">{title as string}</h2>
                    <p className="mt-3 text-sm leading-7 text-muted">{text as string}</p>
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
