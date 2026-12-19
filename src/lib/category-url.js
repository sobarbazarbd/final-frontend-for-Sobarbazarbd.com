export function slugifyCategory(name) {
  return String(name || "category").toLowerCase().trim().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "category";
}
export function getCategoryUrl(category) {
  if (!category?.id) return "/shop";
  return `/category/${slugifyCategory(category.name)}-${category.id}`;
}
export function parseCategoryId(slug) {
  const value = String(slug || "");
  if (/^\d+$/.test(value)) return value;
  const match = value.match(/-(\d+)$/);
  return match ? match[1] : value;
}
