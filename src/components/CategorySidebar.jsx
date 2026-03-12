"use client";
import React, { useContext } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NavFooterContext } from "@/context/NavFooterProvider";

// Map category name to Phosphor filled icon
const getIconForCategory = (name = "") => {
  const n = name.toLowerCase();
  if (n.includes("book") || n.includes("stationery") || n.includes("education")) return "ph-fill ph-book-open-text";
  if (n.includes("electronic") || n.includes("laptop") || n.includes("computer")) return "ph-fill ph-desktop-tower";
  if (n.includes("mobile") || n.includes("phone") || n.includes("tablet")) return "ph-fill ph-device-mobile";
  if (n.includes("fashion") || n.includes("clothing") || n.includes("shirt") || n.includes("dress")) return "ph-fill ph-t-shirt";
  if (n.includes("home") || n.includes("kitchen") || n.includes("furniture")) return "ph-fill ph-house-line";
  if (n.includes("sport") || n.includes("fitness") || n.includes("gym")) return "ph-fill ph-football";
  if (n.includes("beauty") || n.includes("cosmetic") || n.includes("skincare")) return "ph-fill ph-flower-lotus";
  if (n.includes("toy") || n.includes("game") || n.includes("kids") || n.includes("children")) return "ph-fill ph-game-controller";
  if (n.includes("health") || n.includes("medicine") || n.includes("pharmacy")) return "ph-fill ph-first-aid-kit";
  if (n.includes("bag") || n.includes("luggage") || n.includes("travel")) return "ph-fill ph-handbag-simple";
  if (n.includes("automotive") || n.includes("car") || n.includes("vehicle")) return "ph-fill ph-car-profile";
  if (n.includes("food") || n.includes("grocery") || n.includes("organic") || n.includes("vegetable") || n.includes("fruit")) return "ph-fill ph-carrot";
  if (n.includes("meat") || n.includes("fish") || n.includes("seafood")) return "ph-fill ph-fish-simple";
  if (n.includes("dairy") || n.includes("egg") || n.includes("milk")) return "ph-fill ph-egg";
  if (n.includes("bread") || n.includes("bakery") || n.includes("cake")) return "ph-fill ph-bread";
  if (n.includes("beverage") || n.includes("drink") || n.includes("juice") || n.includes("water")) return "ph-fill ph-coffee";
  if (n.includes("jewel") || n.includes("watch") || n.includes("accessory") || n.includes("accessories")) return "ph-fill ph-watch";
  if (n.includes("tool") || n.includes("hardware")) return "ph-fill ph-wrench";
  if (n.includes("pet") || n.includes("animal")) return "ph-fill ph-paw-print";
  if (n.includes("baby") || n.includes("infant")) return "ph-fill ph-baby";
  if (n.includes("clean") || n.includes("household") || n.includes("supply")) return "ph-fill ph-broom";
  if (n.includes("pantry") || n.includes("staple") || n.includes("rice") || n.includes("oil")) return "ph-fill ph-bowl-food";
  if (n.includes("breakfast") || n.includes("cereal") || n.includes("snack")) return "ph-fill ph-cookie";
  if (n.includes("frozen")) return "ph-fill ph-snowflake";
  if (n.includes("spice") || n.includes("masala") || n.includes("herb")) return "ph-fill ph-pepper";
  return "ph-fill ph-package";
};

// Color palette for icon backgrounds
const iconColors = [
  { bg: "#fef3c7", color: "#d97706" },
  { bg: "#dbeafe", color: "#2563eb" },
  { bg: "#fce7f3", color: "#db2777" },
  { bg: "#d1fae5", color: "#059669" },
  { bg: "#ede9fe", color: "#7c3aed" },
  { bg: "#ffedd5", color: "#ea580c" },
  { bg: "#e0f2fe", color: "#0284c7" },
  { bg: "#fef9c3", color: "#ca8a04" },
  { bg: "#f3e8ff", color: "#9333ea" },
  { bg: "#dcfce7", color: "#16a34a" },
  { bg: "#fee2e2", color: "#dc2626" },
  { bg: "#cffafe", color: "#0891b2" },
];

const CategorySidebar = () => {
  const navFooter = useContext(NavFooterContext);
  const categories = navFooter?.categories ?? [];
  const pathname = usePathname();

  return (
    <aside className="global-sidebar">
      <div className="global-sidebar__inner">
        <div className="global-sidebar__header">
          <div className="global-sidebar__header-icon">
            <i className="ph-fill ph-squares-four" />
          </div>
          <span>All Categories</span>
        </div>
        <nav className="global-sidebar__nav">
          <ul className="global-sidebar__list">
            {categories.length > 0
              ? categories.map((cat, idx) => {
                  const isActive = pathname === `/category/${cat.id}`;
                  const iconClass = getIconForCategory(cat.name);
                  const colorSet = iconColors[idx % iconColors.length];
                  return (
                    <li key={cat.id} className={`global-sidebar__item${isActive ? " active" : ""}`}>
                      <Link
                        href={`/category/${cat.id}`}
                        className="global-sidebar__link"
                      >
                        <span
                          className="global-sidebar__icon-box"
                          style={{ background: colorSet.bg, color: colorSet.color }}
                        >
                          <i className={iconClass} />
                        </span>
                        <span className="global-sidebar__name">{cat.name}</span>
                        <span className="global-sidebar__arrow">
                          <i className="ph ph-caret-right" />
                        </span>
                      </Link>
                    </li>
                  );
                })
              : Array.from({ length: 10 }).map((_, i) => (
                  <li key={i} className="global-sidebar__item">
                    <div className="global-sidebar__skeleton">
                      <div className="global-sidebar__skeleton-icon" />
                      <div className="global-sidebar__skeleton-text" />
                    </div>
                  </li>
                ))}
          </ul>
        </nav>
        <div className="global-sidebar__footer">
          <Link href="/shop" className="global-sidebar__browse-all">
            <i className="ph-fill ph-storefront" />
            <span>Browse All Products</span>
          </Link>
        </div>
      </div>
    </aside>
  );
};

export default CategorySidebar;
