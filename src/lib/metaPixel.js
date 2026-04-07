/**
 * Meta Pixel event helpers
 * Call these after user interactions to enable catalogue matching.
 * content_ids must match the product IDs used in your Facebook catalogue.
 */

const CURRENCY = "BDT";

function fbq(...args) {
  if (typeof window !== "undefined" && typeof window.fbq === "function") {
    window.fbq(...args);
  }
}

/**
 * Fire ViewContent – call when a product detail page loads.
 * @param {object} params
 * @param {string|number} params.contentId  – product ID (must match catalogue)
 * @param {string}        params.contentName – product name
 * @param {number}        params.value       – current price
 */
export function trackViewContent({ contentId, contentName, value = 0 }) {
  fbq("track", "ViewContent", {
    content_ids: [String(contentId)],
    content_type: "product",
    content_name: contentName || "",
    value: Number(value) || 0,
    currency: CURRENCY,
  });
}

/**
 * Fire AddToCart – call immediately after a product is added to cart.
 * @param {object} params
 * @param {string|number} params.contentId  – product ID (must match catalogue)
 * @param {string}        params.contentName – product name
 * @param {number}        params.value       – price × quantity
 * @param {number}        params.quantity
 */
export function trackAddToCart({ contentId, contentName, value = 0, quantity = 1 }) {
  fbq("track", "AddToCart", {
    content_ids: [String(contentId)],
    content_type: "product",
    content_name: contentName || "",
    value: Number(value) || 0,
    currency: CURRENCY,
    num_items: quantity,
  });
}

/**
 * Fire Purchase – call after a successful order placement.
 * @param {object} params
 * @param {string[]} params.contentIds – array of product IDs in the order
 * @param {number}   params.value      – total order value
 * @param {number}   params.numItems   – total number of items
 */
export function trackPurchase({ contentIds, value = 0, numItems = 1 }) {
  fbq("track", "Purchase", {
    content_ids: contentIds.map(String),
    content_type: "product",
    value: Number(value) || 0,
    currency: CURRENCY,
    num_items: numItems,
  });
}
