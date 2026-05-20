/**
 * Meta Pixel disabled.
 *
 * All helpers are no-ops so existing call sites (BestSellsOne, Checkout,
 * ProductDetailsTwo, etc.) keep importing without breaking. Re-enable by
 * restoring the previous implementation from git history.
 */

export function getMetaContentId() {
  return null;
}

export function trackViewContent() {}

export function trackAddToCart() {}

export function trackInitiateCheckout() {}

export function trackPurchase() {}
