function slugify(value, fallback) {
  const slug = String(value ?? "")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9\u0980-\u09ff]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 96);
  return slug || fallback;
}

/** Readable exclusive-product URL, unique via trailing id. */
export function getExclusiveUrl(product) {
  if (product?.id == null) return "/exclusive";
  return `/exclusive/${slugify(product?.name, "product")}-${product.id}`;
}

export function parseExclusiveId(slug) {
  const value = String(slug || "");
  if (/^\d+$/.test(value)) return value;
  const match = value.match(/-(\d+)$/);
  return match ? match[1] : value;
}
