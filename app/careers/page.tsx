import type { Metadata } from "next";
import { ArrowRight, HeartHandshake, Lightbulb, UsersRound } from "lucide-react";
import { Reveal } from "@/components/motion-primitives";
import { ButtonLink, SectionHeading } from "@/components/ui-primitives";
import { jobs, site } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Careers",
  description: "Join Technonext and work on enterprise logistics technology, AI, product engineering, QA, design, and cloud programs.",
  alternates: { canonical: `${site.siteUrl}/careers` }
};

export default function CareersPage() {
  return (
    <>
      <section className="section-y dark-grid text-white">
        <div className="container-shell max-w-4xl">
          <span className="eyebrow">Careers</span>
          <h1 className="mt-4 text-balance text-4xl font-semibold leading-tight sm:text-6xl">
            Build software that moves real businesses forward.
          </h1>
          <p className="mt-5 text-lg leading-8 text-white/72">
            Technonext careers should showcase engineering craft, learning, ownership, and the opportunity to work on enterprise-scale platforms.
          </p>
          <div className="mt-8">
            <ButtonLink href="/contact">Apply or Refer Talent</ButtonLink>
          </div>
        </div>
      </section>
      <section className="section-y bg-white">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.85fr_1fr]">
          <SectionHeading
            eyebrow="Culture"
            title="A high-trust engineering culture for long-term platform work."
            text="The careers experience balances premium employer branding with practical hiring information."
          />
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              ["Ownership", "Teams own outcomes, quality, and maintainable delivery.", UsersRound],
              ["Learning", "Engineers grow through real product and architecture challenges.", Lightbulb],
              ["Impact", "Work supports freight, commerce, travel, and operations at scale.", HeartHandshake]
            ].map(([title, text, Icon]) => {
              const SafeIcon = Icon as typeof UsersRound;
              return (
                <article key={title as string} className="rounded border border-deep-blue/10 bg-paper p-5">
                  <SafeIcon className="text-orange" size={24} />
                  <h2 className="mt-4 font-bold text-deep-blue">{title as string}</h2>
                  <p className="mt-2 text-sm leading-6 text-muted">{text as string}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>
      <section className="section-y bg-paper">
        <div className="container-shell">
          <SectionHeading eyebrow="Open role categories" title="Roles to feature once hiring data is connected." />
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {jobs.map((job, index) => (
              <Reveal key={job} delay={index * 0.03}>
                <div className="enterprise-card flex items-center justify-between p-5">
                  <span className="font-bold text-deep-blue">{job}</span>
                  <ArrowRight className="text-orange" size={18} />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
