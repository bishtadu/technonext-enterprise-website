import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ButtonLink } from "@/components/ui-primitives";
import { blogPosts, site } from "@/lib/site-data";

type BlogPostPageProps = {
  params: { slug: string };
};

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = params;
  const post = blogPosts.find((item) => item.slug === slug);

  if (!post) {
    return {};
  }

  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `${site.siteUrl}/blog/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.date
    }
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = params;
  const post = blogPosts.find((item) => item.slug === slug);

  if (!post) {
    notFound();
  }

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    author: {
      "@type": "Organization",
      name: site.name
    }
  };

  return (
    <article className="section-y bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <div className="container-shell max-w-3xl">
        <p className="text-sm font-bold uppercase tracking-[0.14em] text-orange">{post.category}</p>
        <h1 className="mt-4 text-balance text-4xl font-semibold leading-tight text-deep-blue sm:text-6xl">{post.title}</h1>
        <p className="mt-5 text-lg leading-8 text-muted">{post.excerpt}</p>
        <div className="mt-6 flex gap-4 text-sm font-semibold text-muted">
          <span>{post.date}</span>
          <span>{post.readTime}</span>
        </div>
        <div className="prose prose-lg mt-10 max-w-none text-ink">
          <p>
            This article is a launch-ready content framework. The final production version should include expert quotes, screenshots, operational examples, and internal links to Technonext service pages.
          </p>
          <p>
            The core message: enterprise teams should treat logistics software as infrastructure, not a collection of disconnected tools. Reliable platforms need clear data contracts, role-based workflows, observability, security, and thoughtful UX for repeated daily use.
          </p>
          <p>
            Technonext can turn this topic into a long-form SEO article supported by diagrams, schema markup, and CTA modules that guide readers toward consultation.
          </p>
        </div>
        <div className="mt-10">
          <ButtonLink href="/contact">Discuss this topic</ButtonLink>
        </div>
      </div>
    </article>
  );
}
