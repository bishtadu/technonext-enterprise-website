import type { Metadata } from "next";
import { site } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy policy for Technonext Technologies.",
  alternates: { canonical: `${site.siteUrl}/privacy-policy` }
};

export default function PrivacyPolicyPage() {
  return (
    <section className="section-y bg-white">
      <div className="container-shell max-w-3xl">
        <h1 className="text-4xl font-semibold text-deep-blue">Privacy Policy</h1>
        <div className="mt-8 grid gap-6 text-base leading-8 text-muted">
          <p>Technonext collects information submitted through contact forms, email, or business inquiries to respond to requests and improve services.</p>
          <p>Information may include name, company, email, phone, project details, and website usage data collected through analytics tools.</p>
          <p>Technonext does not sell personal information. Data may be shared with trusted service providers only when needed for hosting, analytics, CRM, communication, or security.</p>
          <p>Users may request access, correction, or deletion of submitted information by contacting {site.email}.</p>
        </div>
      </div>
    </section>
  );
}
