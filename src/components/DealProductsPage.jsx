import Link from "next/link";
import Image from "next/image";
import { ProductCard } from "@/components/ProductTabSection";

export default function DealProductsPage({ title, description, products, page, hasNextPage, accent = "main-600", heroImage, heroLabel, heroMessage }) {
  return (
    <main className="py-48">
      <div className="container container-lg">
        <nav aria-label="Breadcrumb" className="mb-16 text-sm text-gray-500">
          <Link href="/" className="hover-text-main-600">Home</Link> <span className="mx-6">/</span> {title}
        </nav>
        {heroImage && (
          <section className="position-relative overflow-hidden rounded-16 mb-24" style={{ minHeight: 300, background: "#075536" }}>
            <Image src={heroImage} alt="" fill priority sizes="(max-width: 991px) 100vw, 1320px" style={{ objectFit: "cover", objectPosition: "center" }} />
            <div className="position-relative z-1 d-flex align-items-center h-100 p-24 p-md-48" style={{ minHeight: 300, background: "linear-gradient(90deg, rgba(0, 45, 29, .84) 0%, rgba(0, 45, 29, .6) 40%, rgba(0, 45, 29, .04) 72%)" }}>
              <div className="text-white" style={{ maxWidth: 510 }}>
                <span className="d-inline-flex align-items-center gap-6 text-sm fw-semibold px-12 py-6 rounded-pill mb-12" style={{ background: "rgba(255,255,255,.16)", backdropFilter: "blur(6px)" }}>
                  <i className="ph-fill ph-sparkle" /> {heroLabel}
                </span>
                <h1 className="text-white mb-12" style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)", lineHeight: 1.08 }}>{title}</h1>
                <p className="mb-20" style={{ color: "rgba(255,255,255,.9)", fontSize: "1.05rem" }}>{heroMessage}</p>
                <a href="#deals-list" className="btn rounded-pill fw-semibold" style={{ background: "#f3bf4f", color: "#073c2a" }}>Explore offers <i className="ph ph-arrow-down ms-4" /></a>
              </div>
            </div>
          </section>
        )}

        <section id="deals-list" className="border border-gray-100 rounded-16 p-24">
          <div className="flex-between flex-wrap gap-16 mb-28">
            <div>
              <span className={`d-inline-flex align-items-center gap-6 text-${accent} fw-semibold text-sm mb-8`}>
                <i className="ph-fill ph-fire" /> Limited offers
              </span>
              <h1 className="mb-8">{title}</h1>
              <p className="text-gray-600 mb-0">{description}</p>
            </div>
            <Link href="/shop" className="btn btn-outline-main rounded-pill">Browse all products</Link>
          </div>

          {products.length ? (
            <div className="row g-12">
              {products.map((product) => (
                <div className="col-xxl-2 col-xl-3 col-lg-3 col-sm-4 col-6" key={product.id}>
                  <ProductCard product={product} color={accent} />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-64 text-gray-500">
              <i className="ph ph-tag text-4xl d-block mb-12" />
              No offers are available right now. Please check back soon.
            </div>
          )}

          {(page > 1 || hasNextPage) && (
            <div className="d-flex justify-content-center gap-12 mt-32">
              {page > 1 && <Link className="btn btn-outline-main rounded-pill" href={`?page=${page - 1}`}>Previous</Link>}
              {hasNextPage && <Link className="btn btn-main rounded-pill" href={`?page=${page + 1}`}>Next deals</Link>}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
