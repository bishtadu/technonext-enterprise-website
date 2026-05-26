import type { Metadata } from "next";
import { Award, Building2, CheckCircle2, ShieldCheck, UsersRound } from "lucide-react";
import { Reveal } from "@/components/motion-primitives";
import { SectionHeading } from "@/components/ui-primitives";
import { designSystem, heroStats, processSteps, site } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "About",
  description: "Learn about Technonext Technologies, an enterprise software and logistics technology partner based in Dhaka.",
  alternates: { canonical: `${site.siteUrl}/about` }
};

export default function AboutPage() {
  return (
    <>
      <section className="section-y bg-paper control-grid">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.85fr_1fr] lg:items-center">
          <Reveal>
            <span className="eyebrow">About Technonext</span>
            <h1 className="mt-4 text-balance text-4xl font-semibold leading-tight text-deep-blue sm:text-6xl">
              A technology-first partner for enterprise platforms and logistics transformation.
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">
              Technonext combines engineering scale, product design, AI capability, QA discipline, and delivery governance to build platforms that support real business operations.
            </p>
          </Reveal>
          <Reveal delay={0.06}>
            <div className="enterprise-card grid gap-4 p-6">
              {heroStats.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div key={stat.label} className="flex items-center gap-4 rounded bg-paper p-4">
                    <span className="grid size-12 place-items-center rounded bg-deep-blue text-orange">
                      <Icon size={22} />
                    </span>
                    <div>
                      <p className="text-2xl font-semibold text-deep-blue">{stat.value}</p>
                      <p className="text-sm text-muted">{stat.label}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-y bg-white">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.8fr_1fr]">
          <SectionHeading
            eyebrow="Operating principles"
            title="Enterprise delivery needs more than attractive interfaces."
            text="The new website positions Technonext around business outcomes, operational reliability, and long-term platform ownership."
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              ["Mission", "Build scalable digital infrastructure for companies modernizing logistics, commerce, and operations.", Building2],
              ["Vision", "Become a leading South Asian enterprise technology partner for freight, supply chain, AI, and product engineering.", Award],
              ["Governance", "Use discovery, architecture reviews, QA discipline, and release controls to reduce platform risk.", ShieldCheck],
              ["Culture", "Create high-performing engineering teams that value clarity, ownership, learning, and customer outcomes.", UsersRound]
            ].map(([title, text, Icon], index) => {
              const SafeIcon = Icon as typeof Building2;
              return (
                <Reveal key={title as string} delay={index * 0.05}>
                  <article className="enterprise-card h-full p-6">
                    <SafeIcon className="text-orange" size={26} />
                    <h2 className="mt-4 text-xl font-bold text-deep-blue">{title as string}</h2>
                    <p className="mt-3 text-sm leading-6 text-muted">{text as string}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-y bg-paper">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Delivery governance"
            title="A repeatable path from business goal to production platform."
            text="Every project should leave behind clean architecture, documented decisions, measurable outcomes, and maintainable systems."
            align="center"
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, index) => (
              <Reveal key={step.title} delay={index * 0.05}>
                <article className="enterprise-card h-full p-6">
                  <CheckCircle2 className="text-orange" size={24} />
                  <h2 className="mt-5 text-xl font-bold text-deep-blue">{step.title}</h2>
                  <p className="mt-3 text-sm leading-6 text-muted">{step.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y bg-white">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Design system"
            title="The brand system supports premium enterprise perception."
            text="These rules guide UI consistency across marketing pages, dashboards, case studies, and future portals."
          />
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {designSystem.map((item) => (
              <div key={item.label} className="rounded border border-deep-blue/10 bg-paper p-5">
                <p className="font-bold text-deep-blue">{item.label}</p>
                <p className="mt-2 text-sm leading-6 text-muted">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
