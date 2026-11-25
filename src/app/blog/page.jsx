import Link from "next/link";
import { shoppingGuides } from "@/lib/shopping-guides";
import Breadcrumb from "@/components/Breadcrumb";
import ColorInit from "@/helper/ColorInit";
import ScrollToTopInit from "@/helper/ScrollToTopInit";

export const metadata = {
  alternates: { canonical: "/blog" },
  title: "Shopping Guides & Updates - SobarbazarBD",
  description: "জুয়েলারি ও কিচেন আইটেমসহ অনলাইনে কেনাকাটার বাংলা গাইড। অর্ডারের আগে মাপ, উপাদান ও দাম মিলিয়ে নিন।",
};

const page = () => {
  return (
    <>
      {/* ColorInit */}
      <ColorInit color={true} />

      {/* ScrollToTop */}
      <ScrollToTopInit color='#FA6400' />

      {/* Breadcrumb */}
      <Breadcrumb title={"Blog"} />

      {/* Blog */}
      <section className="container py-32" lang="bn">
        <h1>অনলাইন কেনাকাটার গাইড</h1>
        {shoppingGuides.map(({ slug, title, description }) => (
          <article className="mb-24" key={slug}>
            <h2><Link href={`/blog/${slug}`}>{title}</Link></h2>
            <p>{description}</p>
          </article>
        ))}
      </section>

      
    </>
  );
};

export default page;
