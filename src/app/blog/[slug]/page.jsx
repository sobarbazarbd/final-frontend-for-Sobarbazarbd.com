import Link from "next/link";
import { notFound } from "next/navigation";
import { shoppingGuides } from "@/lib/shopping-guides";

export function generateStaticParams() {
  return shoppingGuides.map(({ slug }) => ({ slug }));
}

async function getGuide(params) {
  const { slug } = await params;
  const guide = shoppingGuides.find((item) => item.slug === slug);
  if (!guide) notFound();
  return guide;
}

export async function generateMetadata({ params }) {
  const { title, description, slug } = await getGuide(params);
  return {
    title,
    description,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: { type: "article", title, description, url: `/blog/${slug}`, siteName: "SobarbazarBD", images: [{ url: "/assets/images/logo/sobarbazarbd-brand.png", alt: title }] },
    twitter: { card: "summary_large_image", title, description, images: ["/assets/images/logo/sobarbazarbd-brand.png"] },
  };
}

export default async function GuidePage({ params }) {
  const guide = await getGuide(params);
  const related = shoppingGuides.filter((item) => item.slug !== guide.slug);
  return (
    <article className="container py-32" lang="bn">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "Article", headline: guide.title, description: guide.description, inLanguage: "bn", author: { "@type": "Organization", name: "SobarbazarBD" }, publisher: { "@type": "Organization", name: "SobarbazarBD", url: "https://www.sobarbazarbd.com" }, mainEntityOfPage: `https://www.sobarbazarbd.com/blog/${guide.slug}` }).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://www.sobarbazarbd.com/" }, { "@type": "ListItem", position: 2, name: "Blog", item: "https://www.sobarbazarbd.com/blog" }, { "@type": "ListItem", position: 3, name: guide.title, item: `https://www.sobarbazarbd.com/blog/${guide.slug}` }] }).replace(/</g, "\\u003c") }} />
      <p><Link href="/blog">সব কেনাকাটার গাইড</Link></p>
      <h1>{guide.title}</h1>
      <p>{guide.description}</p>
      {guide.sections.map(([heading, body]) => (
        <section className="my-24" key={heading}>
          <h2>{heading}</h2>
          <p>{body}</p>
        </section>
      ))}
      <p><Link href={guide.shopUrl || guide.categoryUrl || `/category/${guide.categoryId}`}>পণ্য দেখুন</Link></p>
      {guide.productLinks && (
        <ul>
          {guide.productLinks.map(({ href, label }) => (
            <li key={href}><Link href={href}>{label}</Link></li>
          ))}
        </ul>
      )}
      <h2>আরও কেনাকাটার গাইড</h2>
      <ul>{related.map((item) => (<li key={item.slug}><Link href={`/blog/${item.slug}`}>{item.title}</Link></li>))}</ul>
      <p><Link href="/return-policy">রিটার্ন নীতি</Link> · <Link href="/contact">যোগাযোগ করুন</Link></p>
    </article>
  );
}
