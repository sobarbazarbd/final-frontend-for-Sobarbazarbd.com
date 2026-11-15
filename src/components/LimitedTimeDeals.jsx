"use client";
import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import OptimizedImage from "./OptimizedImage";
import styles from "./LimitedTimeDeals.module.css";

export default function LimitedTimeDeals({ section }) {
  const items = section?.banner_items || [];
  const rail = useRef(null);
  const [ends, setEnds] = useState({ left: true, right: false });
  useEffect(() => {
    const element = rail.current;
    if (!element) return;
    const sync = () => setEnds({ left: element.scrollLeft < 2, right: element.scrollLeft + element.clientWidth >= element.scrollWidth - 2 });
    const observer = new ResizeObserver(sync);
    observer.observe(element);
    element.addEventListener("scroll", sync, { passive: true });
    sync();
    return () => { observer.disconnect(); element.removeEventListener("scroll", sync); };
  }, [items.length]);
  if (!items.length) return null;
  const move = direction => rail.current?.scrollBy({ left: direction * rail.current.clientWidth * .8, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  return <section className={styles.section} aria-label={section.title || "Limited Time Deals"}>
    <div className="container container-lg"><div className={styles.heading}><h2>{section.title || "Limited Time Deals"}</h2><div><button type="button" disabled={ends.left} onClick={() => move(-1)} aria-label="Previous deal images">←</button><button type="button" disabled={ends.right} onClick={() => move(1)} aria-label="Next deal images">→</button></div></div>
      <div className={styles.rail} ref={rail}>{items.map(item => <Link className={styles.card} key={item.id} href={item.link_url || "/shop"} target={item.link_target || "_self"} rel={item.link_target === "_blank" ? "noopener noreferrer" : undefined}><OptimizedImage src={item.image} width={600} height={960} sizes="(max-width: 575px) 65vw, (max-width: 991px) 35vw, 300px" alt={item.title || "Shop deals"} loading="lazy" /></Link>)}</div>
    </div>
  </section>;
}
