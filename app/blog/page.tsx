import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/motion-primitives";
import { SectionHeading } from "@/components/ui-primitives";
import { blogPosts, site } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Blog",
  description: "Technonext insights on logistics software, freight visibility, AI in supply chain, ERP modernization, and enterprise software development.",
  alternates: { canonical: `${site.siteUrl}/blog` }
};

export default function BlogPage() {
  return (
    <>
      <section className="section-y bg-paper control-grid">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Insights"
            title="SEO-ready thought leadership for logistics and enterprise technology buyers."
            text="The blog supports organic growth through keyword clusters, internal links, and educational content that leads readers toward consultation."
          />
        </div>
      </section>
      <section className="section-y bg-white">
        <div className="container-shell grid gap-5 lg:grid-cols-3">
          {blogPosts.map((post, index) => (
            <Reveal key={post.slug} delay={index * 0.05}>
              <article className="enterprise-card h-full p-6">
                <p className="text-sm font-bold text-orange">{post.category}</p>
                <h2 className="mt-3 text-2xl font-semibold text-deep-blue">{post.title}</h2>
                <p className="mt-3 text-sm leading-7 text-muted">{post.excerpt}</p>
                <div className="mt-5 flex items-center justify-between text-xs font-semibold text-muted">
                  <span>{post.date}</span>
                  <span>{post.readTime}</span>
                </div>
                <Link href={`/blog/${post.slug}`} className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-deep-blue hover:text-orange">
                  Read article <ArrowRight size={16} />
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
