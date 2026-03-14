export const navigation = [
  {
    title: "Home",
    path: "/",
  },
  {
    badge: { text: "Hot", color: "danger" },
    title: "Exclusive",
    path: "/exclusive",
  },
  {
    badge: { text: "New", color: "tertiary" },
    title: "All Product",
    path: "/shop",
  },
  {
    title: "Store",
    path: "/vendor",
    hasMegaMenu: true, // Enable mega menu for stores
  },
  {
    title: "Sobarbazarbd",
    path: "/shop?store=5",
  },
  {
    title: "Contact us",
    path: "/contact",
  },
  {
    title: "Become Seller",
    path: "/become-seller",
    mobileOnly: true, // Only show in mobile menu
  },
];