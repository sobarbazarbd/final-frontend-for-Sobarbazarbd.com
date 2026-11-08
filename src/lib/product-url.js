function slugify(value, fallback) {
  const slug = String(value ?? "")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    // Keep Bangla characters too; many marketplace products are Bangla-only.
    .replace(/[^a-z0-9\u0980-\u09ff]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 96);

  return slug || fallback;
}

/** A readable URL that remains unique even when product names match. */
export function getProductUrl(product) {
  const id = product?.id;
  if (id == null) return "/shop";

  return `/shop/${slugify(product?.store?.name, "store")}/${slugify(
    product?.name,
    "product"
  )}-${id}`;
}

export function getProductIdFromSlug(productSlug) {
  const match = String(productSlug ?? "").match(/-(\d+)$/);
  return match?.[1] ?? null;
}
