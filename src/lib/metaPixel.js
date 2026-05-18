/**
 * Meta Pixel event helpers.
 *
 * For catalogue matching, Meta compares `content_ids` / `contents[].id` with
 * the catalogue item ID. In this project the visible product id can differ
 * from the catalogue id, so prefer SKU/catalog fields and fall back to id.
 */

const CURRENCY = "BDT";

function fbq(...args) {
  if (typeof window !== "undefined" && typeof window.fbq === "function") {
    window.fbq(...args);
  }
}

function normalizeId(value) {
  if (value === undefined || value === null) return null;
  const id = String(value).trim();
  return id || null;
}

export function getMetaContentId({ contentId, product, variant } = {}) {
  const candidates = [
    product?.meta_content_id,
    product?.catalog_id,
    product?.retailer_id,
    product?.content_id,
    variant?.sku,
    product?.default_variant?.sku,
    product?.sku,
    contentId,
    product?.id,
  ];

  for (const candidate of candidates) {
    const id = normalizeId(candidate);
    if (id) return id;
  }

  return null;
}

function toNumber(value, fallback = 0) {
  const number = Number(value);
  return Number.isFinite(number) ? number : fallback;
}

function buildContent({ contentId, product, variant, quantity = 1, itemPrice }) {
  const id = getMetaContentId({ contentId, product, variant });
  if (!id) return null;

  const qty = Math.max(1, toNumber(quantity, 1));
  const content = { id, quantity: qty };
  const price = toNumber(itemPrice, NaN);

  if (Number.isFinite(price)) {
    content.item_price = price;
  }

  return content;
}

function uniqueIds(contents) {
  return Array.from(new Set(contents.map((item) => item.id).filter(Boolean)));
}

export function trackViewContent({
  contentId,
  contentName,
  value = 0,
  product,
  variant,
}) {
  const price = toNumber(value, 0);
  const content = buildContent({
    contentId,
    product,
    variant,
    quantity: 1,
    itemPrice: price,
  });

  if (!content) return;

  fbq("track", "ViewContent", {
    content_ids: [content.id],
    contents: [content],
    content_type: "product",
    content_name: contentName || product?.name || "",
    value: price,
    currency: CURRENCY,
  });
}

export function trackAddToCart({
  contentId,
  contentName,
  value = 0,
  quantity = 1,
  product,
  variant,
}) {
  const qty = Math.max(1, toNumber(quantity, 1));
  const totalValue = toNumber(value, 0);
  const content = buildContent({
    contentId,
    product,
    variant,
    quantity: qty,
    itemPrice: qty ? totalValue / qty : totalValue,
  });

  if (!content) return;

  fbq("track", "AddToCart", {
    content_ids: [content.id],
    contents: [content],
    content_type: "product",
    content_name: contentName || product?.name || "",
    value: totalValue,
    currency: CURRENCY,
    num_items: qty,
  });
}

export function trackInitiateCheckout({
  contents = [],
  value = 0,
  numItems,
}) {
  const normalizedContents = contents
    .map((item) =>
      buildContent({
        contentId: item.contentId ?? item.id,
        product: item.product,
        variant: item.variant,
        quantity: item.quantity,
        itemPrice: item.itemPrice,
      })
    )
    .filter(Boolean);

  if (!normalizedContents.length) return;

  const itemCount =
    numItems ??
    normalizedContents.reduce((sum, item) => sum + toNumber(item.quantity, 1), 0);

  fbq("track", "InitiateCheckout", {
    content_ids: uniqueIds(normalizedContents),
    contents: normalizedContents,
    content_type: "product",
    value: toNumber(value, 0),
    currency: CURRENCY,
    num_items: itemCount,
  });
}

export function trackPurchase({
  contentIds = [],
  contents = [],
  value = 0,
  numItems,
}) {
  const normalizedContents = contents
    .map((item) =>
      buildContent({
        contentId: item.contentId ?? item.id,
        product: item.product,
        variant: item.variant,
        quantity: item.quantity,
        itemPrice: item.itemPrice,
      })
    )
    .filter(Boolean);

  const fallbackContents = contentIds
    .map((id) => buildContent({ contentId: id, quantity: 1 }))
    .filter(Boolean);

  const purchaseContents = normalizedContents.length
    ? normalizedContents
    : fallbackContents;

  if (!purchaseContents.length) return;

  const itemCount =
    numItems ??
    purchaseContents.reduce((sum, item) => sum + toNumber(item.quantity, 1), 0);

  fbq("track", "Purchase", {
    content_ids: uniqueIds(purchaseContents),
    contents: purchaseContents,
    content_type: "product",
    value: toNumber(value, 0),
    currency: CURRENCY,
    num_items: itemCount,
  });
}
