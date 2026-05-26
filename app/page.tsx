import Link from "next/link";
import { ArrowRight, BadgeCheck, BarChart3, CalendarCheck, Layers3 } from "lucide-react";
import { LeadForm } from "@/components/lead-form";
import { PremiumHero } from "@/components/premium-hero";
import { Reveal } from "@/components/motion-primitives";
import { TestimonialCarousel } from "@/components/testimonial-carousel";
import { ButtonLink, SectionHeading, TextLink } from "@/components/ui-primitives";
import {
  caseStudies,
  clientLogos,
  logisticsSolutions,
  processSteps,
  services,
  site
} from "@/lib/site-data";

export default function HomePage() {
  return (
    <>
      <PremiumHero />

      <section className="border-y border-deep-blue/10 bg-white py-8">
        <div className="container-shell grid gap-5 lg:grid-cols-[0.24fr_1fr] lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted">Trusted ecosystem</p>
            <h2 className="mt-2 text-2xl font-semibold text-deep-blue">Client and product experience</h2>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
            {clientLogos.map((client) => (
              <div key={client} className="grid min-h-16 place-items-center rounded border border-deep-blue/10 bg-paper px-3 text-center text-sm font-bold text-deep-blue">
                {client}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y bg-paper">
        <div className="container-shell">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="What we build"
              title="A productized service model for enterprise technology programs."
              text="Technonext combines logistics domain thinking with full-stack engineering, AI, cloud, QA, and product design."
            />
            <TextLink href="/services">View all services</TextLink>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {services.slice(0, 8).map((service, index) => {
              const Icon = service.icon;

              return (
                <Reveal key={service.slug} delay={index * 0.04}>
                  <article id={service.slug} className="enterprise-card group h-full p-6 transition hover:-translate-y-1 hover:border-orange/40">
                    <span className="grid size-12 place-items-center rounded bg-deep-blue text-orange">
                      <Icon size={22} />
                    </span>
                    <h3 className="mt-5 text-xl font-bold text-deep-blue">{service.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-muted">{service.description}</p>
                    <div className="mt-5 grid gap-2">
                      {service.bullets.map((bullet) => (
                        <span key={bullet} className="flex items-center gap-2 text-sm font-semibold text-ink/72">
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
        </div>
      </section>

      <section className="section-y bg-white">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.85fr_1fr] lg:items-center">
          <Reveal>
            <SectionHeading
              eyebrow="Logistics control"
              title="From disconnected freight workflows to one operating system."
              text="Give teams a modern control tower with shipment visibility, route intelligence, booking workflows, exception alerts, customer updates, and analytics."
            />
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/logistics-solutions">Explore Logistics Solutions</ButtonLink>
              <ButtonLink href="/freight-technology" variant="secondary">Freight Technology</ButtonLink>
            </div>
          </Reveal>
          <div className="grid gap-4 md:grid-cols-2">
            {logisticsSolutions.map((solution, index) => {
              const Icon = solution.icon;
              return (
                <Reveal key={solution.title} delay={index * 0.05}>
                  <article className="enterprise-card h-full p-6">
                    <Icon className="text-orange" size={28} />
                    <h3 className="mt-4 text-xl font-bold text-deep-blue">{solution.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-muted">{solution.description}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-y dark-grid text-white">
        <div className="container-shell">
          <Reveal>
            <div className="max-w-3xl">
              <span className="eyebrow">Enterprise transformation</span>
              <h2 className="mt-3 text-balance text-3xl font-semibold leading-tight sm:text-5xl">
                Premium web presence, scalable product architecture, and conversion systems in one build.
              </h2>
            </div>
          </Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, index) => (
              <Reveal key={step.title} delay={index * 0.05}>
                <article className="glass-panel h-full p-6">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold uppercase tracking-[0.14em] text-orange">0{index + 1}</span>
                    <Layers3 size={20} className="text-white/60" />
                  </div>
                  <h3 className="mt-8 text-xl font-bold">{step.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-white/70">{step.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y bg-paper">
        <div className="container-shell">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Proof patterns"
              title="Case-story modules designed for enterprise buyers."
              text="Launch with approved anonymized stories, then upgrade to named customer case studies as permissions are secured."
            />
            <TextLink href="/industries">Explore industries</TextLink>
          </div>
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {caseStudies.map((study, index) => (
              <Reveal key={study.title} delay={index * 0.05}>
                <article className="enterprise-card h-full p-6">
                  <p className="text-sm font-bold text-orange">{study.client}</p>
                  <h3 className="mt-3 text-2xl font-semibold text-deep-blue">{study.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-muted">{study.result}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {study.tags.map((tag) => (
                      <span key={tag} className="rounded bg-paper px-3 py-1 text-xs font-bold text-deep-blue">
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <TestimonialCarousel />

      <section className="section-y bg-white">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.82fr_1fr]">
          <Reveal>
            <span className="eyebrow">
              <CalendarCheck size={16} />
              Start a project
            </span>
            <h2 className="mt-3 text-balance text-3xl font-semibold leading-tight text-deep-blue sm:text-5xl">
              Book a consultation for your logistics, AI, or enterprise software roadmap.
            </h2>
            <p className="mt-5 text-base leading-8 text-muted">
              Share the workflow you want to modernize, the systems involved, and the outcomes your team needs. Technonext can shape a delivery plan around discovery, architecture, build, and scale.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {[
                ["Conversion", "Segmented lead form and CTA tracking", BarChart3],
                ["SEO", "Pillar pages, schema, sitemap, blog clusters", ArrowRight]
              ].map(([title, text, Icon]) => {
                const SafeIcon = Icon as typeof BarChart3;
                return (
                  <div key={title as string} className="rounded border border-deep-blue/10 bg-paper p-4">
                    <SafeIcon size={20} className="text-orange" />
                    <h3 className="mt-3 font-bold text-deep-blue">{title as string}</h3>
                    <p className="mt-2 text-sm text-muted">{text as string}</p>
                  </div>
                );
              })}
            </div>
            <p className="mt-6 text-sm text-muted">
              Contact: <Link href={`mailto:${site.email}`} className="font-bold text-deep-blue hover:text-orange">{site.email}</Link>
            </p>
          </Reveal>
          <Reveal delay={0.06}>
            <LeadForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
