import type { Metadata } from "next";
import { site } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms and conditions for using the Technonext Technologies website.",
  alternates: { canonical: `${site.siteUrl}/terms-and-conditions` }
};

export default function TermsPage() {
  return (
    <section className="section-y bg-white">
      <div className="container-shell max-w-3xl">
        <h1 className="text-4xl font-semibold text-deep-blue">Terms & Conditions</h1>
        <div className="mt-8 grid gap-6 text-base leading-8 text-muted">
          <p>This website provides general information about Technonext services, capabilities, and business inquiries.</p>
          <p>Content on this website is provided for informational purposes and does not create a binding service agreement without a signed proposal, statement of work, or contract.</p>
          <p>Brand names, client references, and third-party marks remain the property of their respective owners.</p>
          <p>Website content, design, and materials may not be copied or reused without written permission from Technonext.</p>
        </div>
      </div>
    </section>
  );
}
