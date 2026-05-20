/**
 * GTM dataLayer helpers — GA4 enhanced ecommerce events.
 *
 * Pushes events that match the demo doc shape:
 *   view_item, add_to_cart, begin_checkout, purchase
 *
 * GTM container is already injected in app/layout.jsx (GTM-TGCC3L8K + Stape).
 * These helpers just push events; the marketer wires up Meta Pixel tags inside GTM.
 */

const CURRENCY = "BDT";

function dlPush(payload) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(payload);
}

function toNumber(v, fb = 0) {
  const n = Number(v);
  return Number.isFinite(n) ? n : fb;
}

function toItem({ id, name, price, quantity, category }) {
  const idStr = id != null ? String(id) : "";
  return {
    id: idStr,
    item_id: idStr,
    item_name: name || "",
    currency: CURRENCY,
    price: toNumber(price, 0),
    item_category: category || "",
    quantity: Math.max(1, toNumber(quantity, 1)),
  };
}

export function pushViewItem({ id, name, price = 0, category = "" }) {
  if (!id) return;
  dlPush({ ecommerce: null });
  dlPush({
    event: "view_item",
    pageType: "product-page",
    productType: "simple",
    ecommerce: {
      currency: CURRENCY,
      value: toNumber(price, 0),
      items: [toItem({ id, name, price, category, quantity: 1 })],
    },
  });
}

export function pushAddToCart({ id, name, price = 0, quantity = 1, category = "" }) {
  if (!id) return;
  const qty = Math.max(1, toNumber(quantity, 1));
  dlPush({ ecommerce: null });
  dlPush({
    event: "add_to_cart",
    pageType: "product-page",
    productType: "simple",
    ecommerce: {
      currency: CURRENCY,
      value: toNumber(price, 0) * qty,
      items: [toItem({ id, name, price, quantity: qty, category })],
    },
  });
}

export function pushBeginCheckout({ items = [], value = 0 }) {
  const list = items
    .map((i) => toItem(i))
    .filter((i) => i.id);
  if (!list.length) return;
  dlPush({ ecommerce: null });
  dlPush({
    event: "begin_checkout",
    pageType: "checkout",
    ecommerce: {
      currency: CURRENCY,
      value: toNumber(value, 0),
      items: list,
    },
  });
}

export function pushPurchase({
  transactionId,
  items = [],
  value = 0,
  shipping = 0,
  tax = 0,
  newCustomer = false,
  userData = {},
}) {
  if (!transactionId) return;
  const list = items
    .map((i) => toItem(i))
    .filter((i) => i.id);
  if (!list.length) return;

  dlPush({ ecommerce: null });
  dlPush({
    event: "purchase",
    pageType: "order-received",
    ecommerce: {
      transaction_id: String(transactionId),
      value: toNumber(value, 0),
      tax: toNumber(tax, 0),
      shipping: toNumber(shipping, 0),
      currency: CURRENCY,
      items: list,
    },
    new_customer: !!newCustomer,
    user_data: {
      first_name: userData.first_name || "",
      email: userData.email || "",
      phone: userData.phone || "",
      street: userData.street || "",
      city: userData.city || "",
      region: userData.region || "",
      postal_code: userData.postal_code || "",
      country: userData.country || "BD",
    },
  });
}
