import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { LeadForm } from "@/components/lead-form";
import { Reveal } from "@/components/motion-primitives";
import { site } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Technonext Technologies for logistics technology, freight software, AI, and enterprise development programs.",
  alternates: { canonical: `${site.siteUrl}/contact` }
};

export default function ContactPage() {
  return (
    <section className="section-y bg-paper control-grid">
      <div className="container-shell grid gap-10 lg:grid-cols-[0.8fr_1fr]">
        <Reveal>
          <span className="eyebrow">Contact</span>
          <h1 className="mt-4 text-balance text-4xl font-semibold leading-tight text-deep-blue sm:text-6xl">
            Start a conversation about your next enterprise platform.
          </h1>
          <p className="mt-5 text-lg leading-8 text-muted">
            Share your goals, systems, timeline, and operational challenges. The team can shape the next step around discovery, architecture, or a delivery roadmap.
          </p>
          <div className="mt-8 grid gap-4">
            <a href={`mailto:${site.email}`} className="enterprise-card flex items-start gap-4 p-5 transition hover:border-orange/40">
              <Mail className="mt-1 text-orange" size={22} />
              <div>
                <p className="font-bold text-deep-blue">Email</p>
                <p className="mt-1 text-sm text-muted">{site.email}</p>
              </div>
            </a>
            <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="enterprise-card flex items-start gap-4 p-5 transition hover:border-orange/40">
              <Phone className="mt-1 text-orange" size={22} />
              <div>
                <p className="font-bold text-deep-blue">Phone</p>
                <p className="mt-1 text-sm text-muted">{site.phone}</p>
              </div>
            </a>
            <div className="enterprise-card flex items-start gap-4 p-5">
              <MapPin className="mt-1 text-orange" size={22} />
              <div>
                <p className="font-bold text-deep-blue">Office</p>
                <p className="mt-1 text-sm leading-6 text-muted">{site.address}</p>
              </div>
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.06}>
          <LeadForm />
        </Reveal>
      </div>
    </section>
  );
}
