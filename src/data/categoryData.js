// Static category data for Rokomari ecommerce layout
export const categoryData = [
  {
    id: 1,
    name: "Books",
    slug: "books",
    icon: "ph ph-book-open",
    iconType: "phosphor",
    itemCount: "500+",
    description: "Wide collection of books across all genres"
  },
  {
    id: 2, 
    name: "Electronics",
    slug: "electronics",
    icon: "ph ph-laptop",
    iconType: "phosphor", 
    itemCount: "200+",
    description: "Latest gadgets and electronic devices"
  },
  {
    id: 3,
    name: "Fashion",
    slug: "fashion",
    icon: "ph ph-t-shirt",
    iconType: "phosphor",
    itemCount: "300+", 
    description: "Trendy clothing and accessories"
  },
  {
    id: 4,
    name: "Home & Kitchen",
    slug: "home-kitchen",
    icon: "ph ph-house",
    iconType: "phosphor",
    itemCount: "150+",
    description: "Essential home and kitchen items"
  },
  {
    id: 5,
    name: "Sports",
    slug: "sports",
    icon: "ph ph-basketball",
    iconType: "phosphor", 
    itemCount: "100+",
    description: "Sports equipment and accessories"
  },
  {
    id: 6,
    name: "Beauty",
    slug: "beauty",
    icon: "ph ph-sparkle",
    iconType: "phosphor",
    itemCount: "80+", 
    description: "Beauty and personal care products"
  },
  {
    id: 7,
    name: "Toys & Games",
    slug: "toys-games", 
    icon: "ph ph-game-controller",
    iconType: "phosphor",
    itemCount: "120+",
    description: "Fun toys and games for all ages"
  },
  {
    id: 8,
    name: "Health",
    slug: "health",
    icon: "ph ph-heart",
    iconType: "phosphor",
    itemCount: "90+",
    description: "Health and wellness products"
  },
  {
    id: 9,
    name: "Mobile & Tablets",
    slug: "mobile-tablets",
    icon: "ph ph-device-mobile",
    iconType: "phosphor",
    itemCount: "75+",
    description: "Latest smartphones and tablets"
  },
  {
    id: 10,
    name: "Bags & Luggage", 
    slug: "bags-luggage",
    icon: "ph ph-handbag",
    iconType: "phosphor",
    itemCount: "60+",
    description: "Stylish bags and travel luggage"
  },
  {
    id: 11,
    name: "Stationery",
    slug: "stationery",
    icon: "ph ph-pen",
    iconType: "phosphor", 
    itemCount: "200+",
    description: "Office and school supplies"
  },
  {
    id: 12,
    name: "Automotive",
    slug: "automotive",
    icon: "ph ph-car", 
    iconType: "phosphor",
    itemCount: "50+",
    description: "Car accessories and parts"
  }
];

// Helper function to get category by slug
export const getCategoryBySlug = (slug) => {
  return categoryData.find(category => category.slug === slug);
};

// Helper function to get category by id
export const getCategoryById = (id) => {
  return categoryData.find(category => category.id === id);
};

// Helper function to get all category names
export const getAllCategoryNames = () => {
  return categoryData.map(category => category.name);
};

// Helper function to get all category slugs  
export const getAllCategorySlugs = () => {
  return categoryData.map(category => category.slug);
};