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
  return { title, description, alternates: { canonical: `/blog/${slug}` } };
}

export default async function GuidePage({ params }) {
  const guide = await getGuide(params);
  return (
    <article className="container py-32" lang="bn">
      <p><Link href="/blog">সব কেনাকাটার গাইড</Link></p>
      <h1>{guide.title}</h1>
      <p>{guide.description}</p>
      {guide.sections.map(([heading, body]) => (
        <section className="my-24" key={heading}>
          <h2>{heading}</h2>
          <p>{body}</p>
        </section>
      ))}
      <p><Link href={guide.shopUrl || `/category/${guide.categoryId}`}>পণ্য দেখুন</Link></p>
      {guide.productLinks && (
        <ul>
          {guide.productLinks.map(({ href, label }) => (
            <li key={href}><Link href={href}>{label}</Link></li>
          ))}
        </ul>
      )}
      <p><Link href="/return-policy">রিটার্ন নীতি</Link> · <Link href="/contact">যোগাযোগ করুন</Link></p>
    </article>
  );
}
