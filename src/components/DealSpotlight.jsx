import Image from "next/image";
import Link from "next/link";
import styles from "./DealSpotlight.module.css";

const spots = [
  {
    href: "/hot-deals",
    image: "/assets/images/banners/hot-deals-hero.png",
    eyebrow: "LIMITED TIME SAVINGS",
    title: "Hot Deals worth grabbing",
    text: "Shop reduced-price finds before the offer ends.",
    action: "Shop hot deals",
  },
  {
    href: "/daily-deals",
    image: "/assets/images/banners/daily-deals-hero.png",
    eyebrow: "FRESH PICKS, EVERY DAY",
    title: "Today’s best discoveries",
    text: "A fresh collection of everyday essentials and new arrivals.",
    action: "Explore daily deals",
  },
];

export default function DealSpotlight() {
  return (
    <section className={styles.section} aria-label="Featured shopping offers">
      <div className="container container-lg">
        <div className={styles.grid}>
          {spots.map((spot) => (
            <Link className={styles.card} href={spot.href} key={spot.href}>
              <Image src={spot.image} alt="" fill sizes="(max-width: 991px) 100vw, 50vw" className={styles.image} />
              <div className={styles.overlay} />
              <div className={styles.content}>
                <span className={styles.eyebrow}>{spot.eyebrow}</span>
                <h2>{spot.title}</h2>
                <p>{spot.text}</p>
                <span className={styles.action}>{spot.action} <i className="ph ph-arrow-right" /></span>
              </div>
            </Link>
          ))}
        </div>

        <div className={styles.trust}>
          <div><i className="ph-fill ph-truck" /><span><strong>Fast delivery</strong>Across Bangladesh</span></div>
          <div><i className="ph-fill ph-hand-coins" /><span><strong>Cash on delivery</strong>Pay when it arrives</span></div>
          <div><i className="ph-fill ph-shield-check" /><span><strong>Secure shopping</strong>Protected checkout</span></div>
          <div><i className="ph-fill ph-arrow-counter-clockwise" /><span><strong>Easy returns</strong>Simple return support</span></div>
        </div>
      </div>
    </section>
  );
}
