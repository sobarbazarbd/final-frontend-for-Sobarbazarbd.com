"use client";

import { useEffect, useRef, useState } from "react";
import { useCart } from "@/context/CartContext";
import toast from "react-hot-toast";
import styles from "./OrderBumps.module.css";

const API = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.NEXT_PUBLIC_API_URL || "https://api.hetdcl.com";
import { formatMoney } from "@/lib/money";

const money = (value) => formatMoney(value);

export default function OrderBumps() {
  const { cartId, cartItems, fetchCartItems } = useCart();
  const [offers, setOffers] = useState([]);
  const [giftProgress, setGiftProgress] = useState(null);
  const [busy, setBusy] = useState(null);
  const [scrollState, setScrollState] = useState({ previous: false, next: false });
  const rail = useRef(null);

  useEffect(() => {
    if (!cartId) { setOffers([]); return; }
    const controller = new AbortController();
    fetch(`${API}/api/v1.0/customers/carts/${cartId}/order-bumps/`, { signal: controller.signal })
      .then(response => response.ok ? response.json() : null)
      .then(body => {
        const data = body?.data || body || {};
        setOffers(data.offers || []);
        const rule = data.gift_rules?.slice().sort((a, b) => a.minimum_products - b.minimum_products)[0];
        setGiftProgress(rule ? { required: rule.minimum_products, count: rule.paid_product_count || 0 } : null);
      })
      .catch(error => { if (error.name !== "AbortError") setOffers([]); });
    return () => controller.abort();
  }, [cartId, cartItems]);

  const syncScroll = () => {
    const element = rail.current;
    if (element) setScrollState({ previous: element.scrollLeft > 2, next: element.scrollLeft + element.clientWidth < element.scrollWidth - 2 });
  };
  useEffect(() => {
    const element = rail.current;
    if (!element) return;
    syncScroll();
    const observer = new ResizeObserver(syncScroll);
    observer.observe(element);
    return () => observer.disconnect();
  }, [offers]);

  const scroll = direction => {
    const element = rail.current;
    if (element) element.scrollBy({ left: direction * element.clientWidth * 0.8, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };
  const toggle = async offer => {
    if (busy !== null) return;
    setBusy(offer.id);
    try {
      const response = await fetch(`${API}/api/v1.0/customers/carts/${cartId}/order-bumps/`, {
        method: offer.selected ? "DELETE" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ offer_id: offer.id }),
      });
      if (!response.ok) {
        const body = await response.json().catch(() => null);
        throw new Error(body?.data?.message || body?.message || "Offer changed or product is unavailable. Please refresh your cart.");
      }
      setOffers(previous => previous.map(item => item.id === offer.id ? { ...item, selected: !offer.selected } : item));
      await fetchCartItems(cartId);
      toast.success(offer.selected ? "Offer removed" : offer.offer_type === "free_gift" ? "Free gift added!" : "Discounted product added");
    } catch (error) { toast.error(error.message); }
    finally { setBusy(null); }
  };

  if (!offers.length && !giftProgress) return null;
  return <section className={styles.section} aria-label="Special checkout offers">
    {giftProgress && <div className={styles.giftProgress} role="status"><strong><i className="ph ph-gift" aria-hidden="true" /> Buy {giftProgress.required} products, get 1 FREE</strong><span>{offers.some(offer => offer.offer_type === "free_gift" && offer.selected) ? "Your FREE gift is in your cart!" : giftProgress.count >= giftProgress.required ? offers.some(offer => offer.offer_type === "free_gift") ? "Your gift offer is unlocked! Tap + on the FREE GIFT below to claim it." : "Gift threshold reached. If the gift product is already in your cart, keep only one unit of its offered variant to claim it." : `Add ${giftProgress.required - giftProgress.count} more different paid product(s) to unlock your gift.`}</span><progress value={Math.min(giftProgress.count, giftProgress.required)} max={giftProgress.required} /><small>One gift per order. Gift and order bump items do not count.</small></div>}
    <div className={styles.header}>
      <div><span className={styles.eyebrow}>A LITTLE EXTRA, FOR LESS</span><h3>Complete your order</h3><p>আপনার জন্য বাছাই করা বিশেষ অফার</p></div>
      <div className={styles.navigation}>
        <button type="button" onClick={() => scroll(-1)} disabled={!scrollState.previous} aria-label="Previous offers"><i className="ph ph-arrow-left" aria-hidden="true" /></button>
        <button type="button" onClick={() => scroll(1)} disabled={!scrollState.next} aria-label="Next offers"><i className="ph ph-arrow-right" aria-hidden="true" /></button>
      </div>
    </div>
    <div ref={rail} className={styles.rail} onScroll={syncScroll}>
      {offers.map(offer => <article key={offer.id} className={`${styles.card} ${offer.selected ? styles.selected : ""}`}>
        <div className={styles.imageWrap}>
          {offer.image_url ? <img src={offer.image_url} alt={offer.product_name} width="180" height="180" loading="lazy" onError={event => { event.currentTarget.style.display = "none"; }} /> : <span className={styles.placeholder}><i className="ph ph-gift" aria-hidden="true" /></span>}
          <span className={styles.badge}>{offer.offer_type === "free_gift" ? "FREE GIFT" : `${offer.discount_percent}% OFF`}</span>
          <button type="button" className={styles.add} disabled={busy !== null} onClick={() => toggle(offer)} aria-pressed={offer.selected} aria-label={`${offer.selected ? "Remove" : "Add"} ${offer.product_name}`} title={offer.selected ? "Remove offer" : "Add offer"}>
            {busy === offer.id ? <span className={styles.spinner} /> : <i className={`ph ${offer.selected ? "ph-check" : "ph-plus"}`} aria-hidden="true" />}
          </button>
        </div>
        <div className={styles.details}><div className={styles.price}><strong>{offer.offer_type === "free_gift" ? "FREE" : `৳${money(offer.offer_price)}`}</strong><del>৳{money(offer.original_price)}</del></div><h4>{offer.product_name}</h4><span className={styles.saving}>{offer.selected ? "✓ Added · tap ✓ to remove" : offer.already_in_cart ? "Already in cart · tap + to make it FREE" : `Save ৳${money(Number(offer.original_price) - Number(offer.offer_price))}`}</span></div>
      </article>)}
    </div>
    <p className={styles.note}><i className="ph ph-tag" aria-hidden="true" /> মূল পণ্যটি cart-এ থাকলে প্রতিটি অফারের ১টি পণ্যে ছাড় পাবেন।</p>
  </section>;
}
