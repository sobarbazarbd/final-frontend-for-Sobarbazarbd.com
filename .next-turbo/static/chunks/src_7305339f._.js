(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/lib/metaPixel.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Meta Pixel disabled.
 *
 * All helpers are no-ops so existing call sites (BestSellsOne, Checkout,
 * ProductDetailsTwo, etc.) keep importing without breaking. Re-enable by
 * restoring the previous implementation from git history.
 */ __turbopack_context__.s([
    "getMetaContentId",
    ()=>getMetaContentId,
    "trackAddToCart",
    ()=>trackAddToCart,
    "trackInitiateCheckout",
    ()=>trackInitiateCheckout,
    "trackPurchase",
    ()=>trackPurchase,
    "trackViewContent",
    ()=>trackViewContent
]);
function getMetaContentId() {
    return null;
}
function trackViewContent() {}
function trackAddToCart() {}
function trackInitiateCheckout() {}
function trackPurchase() {}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/dataLayer.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * GTM dataLayer helpers — GA4 enhanced ecommerce events.
 *
 * Pushes events that match the demo doc shape:
 *   view_item, add_to_cart, begin_checkout, purchase
 *
 * GTM container is already injected in app/layout.jsx (GTM-TGCC3L8K + Stape).
 * These helpers just push events; the marketer wires up Meta Pixel tags inside GTM.
 */ __turbopack_context__.s([
    "pushAddToCart",
    ()=>pushAddToCart,
    "pushBeginCheckout",
    ()=>pushBeginCheckout,
    "pushPurchase",
    ()=>pushPurchase,
    "pushViewItem",
    ()=>pushViewItem
]);
const CURRENCY = "BDT";
function dlPush(payload) {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(payload);
}
function toNumber(v) {
    let fb = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
    const n = Number(v);
    return Number.isFinite(n) ? n : fb;
}
function toItem(param) {
    let { id, name, price, quantity, category } = param;
    const idStr = id != null ? String(id) : "";
    return {
        id: idStr,
        item_id: idStr,
        item_name: name || "",
        currency: CURRENCY,
        price: toNumber(price, 0),
        item_category: category || "",
        quantity: Math.max(1, toNumber(quantity, 1))
    };
}
function pushViewItem(param) {
    let { id, name, price = 0, category = "" } = param;
    if (!id) return;
    dlPush({
        ecommerce: null
    });
    dlPush({
        event: "view_item",
        pageType: "product-page",
        productType: "simple",
        ecommerce: {
            currency: CURRENCY,
            value: toNumber(price, 0),
            items: [
                toItem({
                    id,
                    name,
                    price,
                    category,
                    quantity: 1
                })
            ]
        }
    });
}
function pushAddToCart(param) {
    let { id, name, price = 0, quantity = 1, category = "" } = param;
    if (!id) return;
    const qty = Math.max(1, toNumber(quantity, 1));
    dlPush({
        ecommerce: null
    });
    dlPush({
        event: "add_to_cart",
        pageType: "product-page",
        productType: "simple",
        ecommerce: {
            currency: CURRENCY,
            value: toNumber(price, 0) * qty,
            items: [
                toItem({
                    id,
                    name,
                    price,
                    quantity: qty,
                    category
                })
            ]
        }
    });
}
function pushBeginCheckout(param) {
    let { items = [], value = 0 } = param;
    const list = items.map((i)=>toItem(i)).filter((i)=>i.id);
    if (!list.length) return;
    dlPush({
        ecommerce: null
    });
    dlPush({
        event: "begin_checkout",
        pageType: "checkout",
        ecommerce: {
            currency: CURRENCY,
            value: toNumber(value, 0),
            items: list
        }
    });
}
function pushPurchase(param) {
    let { transactionId, items = [], value = 0, shipping = 0, tax = 0, newCustomer = false, userData = {} } = param;
    if (!transactionId) return;
    const list = items.map((i)=>toItem(i)).filter((i)=>i.id);
    if (!list.length) return;
    dlPush({
        ecommerce: null
    });
    dlPush({
        event: "purchase",
        pageType: "order-received",
        ecommerce: {
            transaction_id: String(transactionId),
            value: toNumber(value, 0),
            tax: toNumber(tax, 0),
            shipping: toNumber(shipping, 0),
            currency: CURRENCY,
            items: list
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
            country: userData.country || "BD"
        }
    });
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/product-url.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getProductIdFromSlug",
    ()=>getProductIdFromSlug,
    "getProductUrl",
    ()=>getProductUrl
]);
function slugify(value, fallback) {
    const slug = String(value !== null && value !== void 0 ? value : "").normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase()// Keep Bangla characters too; many marketplace products are Bangla-only.
    .replace(/[^a-z0-9\u0980-\u09ff]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 96);
    return slug || fallback;
}
function getProductUrl(product) {
    var _product_store;
    const id = product === null || product === void 0 ? void 0 : product.id;
    if (id == null) return "/shop";
    return "/shop/".concat(slugify(product === null || product === void 0 ? void 0 : (_product_store = product.store) === null || _product_store === void 0 ? void 0 : _product_store.name, "store"), "/").concat(slugify(product === null || product === void 0 ? void 0 : product.name, "product"), "-").concat(id);
}
function getProductIdFromSlug(productSlug) {
    const match = String(productSlug !== null && productSlug !== void 0 ? productSlug : "").match(/-(\d+)$/);
    var _match_;
    return (_match_ = match === null || match === void 0 ? void 0 : match[1]) !== null && _match_ !== void 0 ? _match_ : null;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/ShopSection.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/styled-jsx/style.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$slider$2f$dist$2f$es$2f$dev$2f$components$2f$ReactSlider$2f$ReactSlider$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-slider/dist/es/dev/components/ReactSlider/ReactSlider.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$CartContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/CartContext.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$GeolocationContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/GeolocationContext.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-hot-toast/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$metaPixel$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/metaPixel.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dataLayer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/dataLayer.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$product$2d$url$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/product-url.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$money$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/money.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2d$origin$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/api-origin.js [app-client] (ecmascript)");
;
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
;
;
;
;
;
;
const ShopSection = (param)=>{
    let { categories, brands, productsData, exclusiveProducts = [], selectedCategory, selectedBrand, selectedStore, storeData, currentPage, pageSize, hasLocation } = param;
    var _filterOptions_price_range, _filterOptions_price_range1;
    _s();
    let [grid, setGrid] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    let [active, setActive] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    let [addingId, setAddingId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    let [searchValue, setSearchValue] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    let [priceRange, setPriceRange] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([
        0,
        500000
    ]);
    let [selectedRating, setSelectedRating] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    let [filterOptions, setFilterOptions] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    let [expandedCategories, setExpandedCategories] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({});
    const { userLocation, locationStatus, requestLocation, clearLocation } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$GeolocationContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGeolocation"])();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const searchParams = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSearchParams"])();
    const searchParam = searchParams.get("search") || "";
    const minPriceParam = searchParams.get("min_price");
    const maxPriceParam = searchParams.get("max_price");
    const minRatingParam = searchParams.get("min_rating");
    const sortParam = searchParams.get("ordering");
    // Initialize search value from URL
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].useEffect({
        "ShopSection.useEffect": ()=>{
            if (searchParam) {
                setSearchValue(searchParam);
            }
        }
    }["ShopSection.useEffect"], [
        searchParam
    ]);
    // Fetch filter options (categories with subcategories, brands, price range)
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].useEffect({
        "ShopSection.useEffect": ()=>{
            const fetchFilterOptions = {
                "ShopSection.useEffect.fetchFilterOptions": async ()=>{
                    try {
                        const apiBaseUrl = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2d$origin$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["API_ORIGIN"];
                        const res = await fetch("".concat(apiBaseUrl, "/api/v1.0/customers/products/filter_options/"));
                        if (res.ok) {
                            const data = await res.json();
                            setFilterOptions(data);
                            // Set initial price range from API
                            if (data.price_range) {
                                setPriceRange([
                                    minPriceParam ? parseInt(minPriceParam) : data.price_range.min,
                                    maxPriceParam ? parseInt(maxPriceParam) : data.price_range.max
                                ]);
                            }
                        }
                    } catch (err) {
                        console.error('Error fetching filter options:', err);
                    }
                }
            }["ShopSection.useEffect.fetchFilterOptions"];
            fetchFilterOptions();
        }
    }["ShopSection.useEffect"], []);
    // Initialize filters from URL
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].useEffect({
        "ShopSection.useEffect": ()=>{
            if (minRatingParam) {
                setSelectedRating(parseFloat(minRatingParam));
            }
        }
    }["ShopSection.useEffect"], [
        minRatingParam
    ]);
    let sidebarController = ()=>setActive(!active);
    const { addToCart, addDropshippingToCart, refreshCart } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$CartContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCart"])();
    // Products data
    const products = (productsData === null || productsData === void 0 ? void 0 : productsData.results) || [];
    const count = (productsData === null || productsData === void 0 ? void 0 : productsData.count) || 0;
    const totalPages = Math.max(1, Math.ceil(count / pageSize));
    const pageNumbers = [];
    for(let i = 1; i <= totalPages; i++)pageNumbers.push(i);
    // URL params
    const categoryParam = searchParams.get("category");
    const brandParam = searchParams.get("brand");
    const storeParam = searchParams.get("store");
    const pageParam = searchParams.get("page");
    const latParam = searchParams.get("lat");
    const lngParam = searchParams.get("lng");
    // Sync geolocation to URL when location becomes available
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ShopSection.useEffect": ()=>{
            if (userLocation && !latParam) {
                const params = new URLSearchParams(searchParams.toString());
                params.set("lat", userLocation.lat);
                params.set("lng", userLocation.lng);
                params.delete("page");
                router.push("/shop?".concat(params.toString()));
            }
        }
    }["ShopSection.useEffect"], [
        userLocation
    ]);
    const handleUseLocation = ()=>{
        requestLocation();
    };
    const handleClearLocation = ()=>{
        clearLocation();
        const params = new URLSearchParams(searchParams.toString());
        params.delete("lat");
        params.delete("lng");
        router.push("/shop?".concat(params.toString()));
    };
    const currentCategory = categoryParam || selectedCategory;
    const currentBrand = brandParam || selectedBrand;
    const currentStore = storeParam || selectedStore;
    const currentPg = pageParam ? parseInt(pageParam) : currentPage;
    // Calculate showing text
    const startItem = (currentPg - 1) * pageSize + 1;
    const endItem = Math.min(currentPg * pageSize, count);
    // Handlers
    const handleCategoryClick = (catId)=>{
        const params = new URLSearchParams(searchParams.toString());
        params.set("category", catId);
        params.delete("page");
        router.push("/shop?".concat(params.toString()));
    };
    const handleBrandChange = (brandId)=>{
        const params = new URLSearchParams(searchParams.toString());
        params.set("brand", brandId);
        params.delete("page");
        router.push("/shop?".concat(params.toString()));
    };
    const handleClearStoreFilter = ()=>{
        const params = new URLSearchParams(searchParams.toString());
        params.delete("store");
        params.delete("page");
        router.push("/shop?".concat(params.toString()));
    };
    const handlePageChange = (page)=>{
        const params = new URLSearchParams(searchParams.toString());
        params.set("page", page);
        if (currentCategory) params.set("category", currentCategory);
        router.push("/shop?".concat(params.toString(), "#all-products"), {
            scroll: false
        });
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ShopSection.useEffect": ()=>{
            if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
            ;
            if (window.location.hash !== "#all-products") return;
            const timer = window.setTimeout({
                "ShopSection.useEffect.timer": ()=>{
                    const productsSection = document.getElementById("all-products");
                    if (!productsSection) return;
                    const headerOffset = 110;
                    const targetTop = productsSection.getBoundingClientRect().top + window.scrollY - headerOffset;
                    window.scrollTo({
                        top: Math.max(targetTop, 0),
                        behavior: "smooth"
                    });
                }
            }["ShopSection.useEffect.timer"], 50);
            return ({
                "ShopSection.useEffect": ()=>window.clearTimeout(timer)
            })["ShopSection.useEffect"];
        }
    }["ShopSection.useEffect"], [
        currentPg,
        products.length,
        exclusiveProducts.length
    ]);
    const handleSearchSubmit = (e)=>{
        e.preventDefault();
        const params = new URLSearchParams(searchParams.toString());
        if (searchValue) {
            params.set("search", searchValue);
        } else {
            params.delete("search");
        }
        params.delete("page");
        router.push("/shop?".concat(params.toString()));
    };
    const handlePriceFilter = ()=>{
        const params = new URLSearchParams(searchParams.toString());
        params.set("min_price", priceRange[0]);
        params.set("max_price", priceRange[1]);
        params.delete("page");
        router.push("/shop?".concat(params.toString()));
    };
    const handleRatingChange = (rating)=>{
        setSelectedRating(rating);
        const params = new URLSearchParams(searchParams.toString());
        if (rating) {
            params.set("min_rating", rating);
        } else {
            params.delete("min_rating");
        }
        params.delete("page");
        router.push("/shop?".concat(params.toString()));
    };
    const handleSortChange = (e)=>{
        const sortValue = e.target.value;
        const params = new URLSearchParams(searchParams.toString());
        if (sortValue === "latest") {
            params.set("ordering", "-created_at");
        } else if (sortValue === "price-low") {
            params.set("ordering", "variants__price");
        } else if (sortValue === "price-high") {
            params.set("ordering", "-variants__price");
        } else {
            params.delete("ordering");
        }
        params.delete("page");
        router.push("/shop?".concat(params.toString()));
    };
    const handleClearFilters = ()=>{
        router.push('/shop');
        setSelectedRating(null);
        if (filterOptions === null || filterOptions === void 0 ? void 0 : filterOptions.price_range) {
            setPriceRange([
                filterOptions.price_range.min,
                filterOptions.price_range.max
            ]);
        }
    };
    const hasActiveFilters = ()=>{
        return currentCategory || currentBrand || currentStore || minPriceParam || maxPriceParam || minRatingParam || sortParam || searchParam;
    };
    const handleAddToCart = async (product, e)=>{
        var _product_images_, _product_images, _product_default_variant;
        e.preventDefault();
        // Capture position before async call (event gets nullified after await)
        const btnRect = e.currentTarget.getBoundingClientRect();
        const flyStartX = btnRect.left + btnRect.width / 2;
        const flyStartY = btnRect.top;
        const flyImage = ((_product_images = product.images) === null || _product_images === void 0 ? void 0 : (_product_images_ = _product_images[0]) === null || _product_images_ === void 0 ? void 0 : _product_images_.image) || "/assets/images/thumbs/product-two-img1.png";
        if (!((_product_default_variant = product.default_variant) === null || _product_default_variant === void 0 ? void 0 : _product_default_variant.id)) {
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].error("No variant available for this product.");
            return;
        }
        setAddingId(product.id);
        const result = await addToCart(product.default_variant.id, 1);
        setAddingId(null);
        if (result.success) {
            var _product_default_variant1, _product_default_variant2, _product_default_variant3, _product_default_variant4, _product_category;
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$metaPixel$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["trackAddToCart"])({
                product,
                variant: product.default_variant,
                contentName: product.name,
                value: ((_product_default_variant1 = product.default_variant) === null || _product_default_variant1 === void 0 ? void 0 : _product_default_variant1.final_price) || ((_product_default_variant2 = product.default_variant) === null || _product_default_variant2 === void 0 ? void 0 : _product_default_variant2.price) || 0,
                quantity: 1
            });
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dataLayer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["pushAddToCart"])({
                id: product.id,
                name: product.name,
                price: ((_product_default_variant3 = product.default_variant) === null || _product_default_variant3 === void 0 ? void 0 : _product_default_variant3.final_price) || ((_product_default_variant4 = product.default_variant) === null || _product_default_variant4 === void 0 ? void 0 : _product_default_variant4.price) || 0,
                quantity: 1,
                category: (product === null || product === void 0 ? void 0 : (_product_category = product.category) === null || _product_category === void 0 ? void 0 : _product_category.name) || ""
            });
            refreshCart();
            // Trigger fly-to-cart animation
            window.dispatchEvent(new CustomEvent("flyToCart", {
                detail: {
                    imageUrl: flyImage,
                    startX: flyStartX,
                    startY: flyStartY
                }
            }));
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].success(/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                children: [
                    "Added to cart!",
                    " ",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "btn btn-link text-main-600 p-0 text-decoration-underline",
                        onClick: ()=>router.push("/cart"),
                        children: "View Cart"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ShopSection.jsx",
                        lineNumber: 295,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ShopSection.jsx",
                lineNumber: 293,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0)), {
                duration: 4000
            });
        } else {
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].error(result.error || "Failed to add to cart");
        }
    };
    const handleAddExclusiveToCart = async (product, e)=>{
        var _product_product_images;
        e.preventDefault();
        if (product.is_variable && ((_product_product_images = product.product_images) === null || _product_product_images === void 0 ? void 0 : _product_product_images.length) > 0) {
            router.push("/exclusive/".concat(product.id));
            return;
        }
        setAddingId("exclusive-".concat(product.id));
        const result = await addDropshippingToCart({
            productId: product.id,
            droplooImageId: null,
            size: "",
            color: "",
            unitPrice: product.display_price || product.selling_price || product.regular_price || 0,
            quantity: 1
        });
        setAddingId(null);
        if (result.success) {
            refreshCart();
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].success("Added to cart!");
        } else {
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].error(result.error || "Failed to add to cart");
        }
    };
    // Handle subcategory filter
    const handleSubcategoryClick = (subcatId)=>{
        const params = new URLSearchParams(searchParams.toString());
        params.set("supplier_product__subcategories", subcatId);
        params.delete("category");
        params.delete("page");
        router.push("/shop?".concat(params.toString()));
    };
    // Toggle category expansion
    const toggleCategory = (catId)=>{
        setExpandedCategories((prev)=>({
                ...prev,
                [catId]: !prev[catId]
            }));
    };
    // Render categories with subcategories as accordion
    const renderCategories = ()=>{
        const dataSource = (filterOptions === null || filterOptions === void 0 ? void 0 : filterOptions.categories) || categories;
        if (!dataSource) return null;
        const subcategoryParam = searchParams.get("supplier_product__subcategories");
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
            className: "max-h-540 overflow-y-auto scroll-sm",
            children: dataSource.map((cat)=>{
                const isExpanded = expandedCategories[cat.id];
                const hasSubcategories = cat.subcategories && cat.subcategories.length > 0;
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                    className: "mb-12",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "d-flex align-items-center justify-content-between",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "cursor-pointer py-2 fw-semibold flex-grow-1 ".concat(currentCategory == cat.id ? "text-main-600" : "text-gray-900 hover-text-main-600"),
                                    onClick: ()=>handleCategoryClick(cat.id),
                                    children: cat.name
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ShopSection.jsx",
                                    lineNumber: 368,
                                    columnNumber: 17
                                }, ("TURBOPACK compile-time value", void 0)),
                                hasSubcategories && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: (e)=>{
                                        e.stopPropagation();
                                        toggleCategory(cat.id);
                                    },
                                    className: "btn btn-sm p-0 ms-2",
                                    style: {
                                        width: '24px',
                                        height: '24px'
                                    },
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                        className: "ph ".concat(isExpanded ? 'ph-caret-up' : 'ph-caret-down', " text-gray-600")
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ShopSection.jsx",
                                        lineNumber: 386,
                                        columnNumber: 21
                                    }, ("TURBOPACK compile-time value", void 0))
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ShopSection.jsx",
                                    lineNumber: 378,
                                    columnNumber: 19
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/ShopSection.jsx",
                            lineNumber: 367,
                            columnNumber: 15
                        }, ("TURBOPACK compile-time value", void 0)),
                        hasSubcategories && isExpanded && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                            className: "ms-16 mt-8",
                            children: cat.subcategories.map((subcat)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                    className: "mb-8",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "cursor-pointer py-1 text-sm ".concat(subcategoryParam == subcat.id ? "text-main-600 fw-medium" : "text-gray-600 hover-text-main-600"),
                                        onClick: (e)=>{
                                            e.stopPropagation();
                                            handleSubcategoryClick(subcat.id);
                                        },
                                        children: subcat.name
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ShopSection.jsx",
                                        lineNumber: 395,
                                        columnNumber: 23
                                    }, ("TURBOPACK compile-time value", void 0))
                                }, subcat.id, false, {
                                    fileName: "[project]/src/components/ShopSection.jsx",
                                    lineNumber: 394,
                                    columnNumber: 21
                                }, ("TURBOPACK compile-time value", void 0)))
                        }, void 0, false, {
                            fileName: "[project]/src/components/ShopSection.jsx",
                            lineNumber: 392,
                            columnNumber: 17
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, cat.id, true, {
                    fileName: "[project]/src/components/ShopSection.jsx",
                    lineNumber: 366,
                    columnNumber: 13
                }, ("TURBOPACK compile-time value", void 0));
            })
        }, void 0, false, {
            fileName: "[project]/src/components/ShopSection.jsx",
            lineNumber: 360,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0));
    };
    // Render brands
    const renderBrands = ()=>{
        if (!brands) return null;
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
            className: "max-h-540 overflow-y-auto scroll-sm",
            children: brands.map((brand)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                    className: "mb-24",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "form-check common-check common-radio",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                className: "form-check-input",
                                type: "radio",
                                name: "brand",
                                id: "brand".concat(brand.id),
                                checked: String(currentBrand) === String(brand.id),
                                onChange: ()=>handleBrandChange(brand.id)
                            }, void 0, false, {
                                fileName: "[project]/src/components/ShopSection.jsx",
                                lineNumber: 427,
                                columnNumber: 15
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                className: "form-check-label d-flex align-items-center",
                                htmlFor: "brand".concat(brand.id),
                                children: [
                                    brand.image && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                        src: brand.image,
                                        alt: brand.name,
                                        className: "rounded me-2",
                                        style: {
                                            width: 22,
                                            height: 22,
                                            objectFit: 'contain'
                                        }
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ShopSection.jsx",
                                        lineNumber: 437,
                                        columnNumber: 19
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    brand.name
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ShopSection.jsx",
                                lineNumber: 435,
                                columnNumber: 15
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ShopSection.jsx",
                        lineNumber: 426,
                        columnNumber: 13
                    }, ("TURBOPACK compile-time value", void 0))
                }, brand.id, false, {
                    fileName: "[project]/src/components/ShopSection.jsx",
                    lineNumber: 425,
                    columnNumber: 11
                }, ("TURBOPACK compile-time value", void 0)))
        }, void 0, false, {
            fileName: "[project]/src/components/ShopSection.jsx",
            lineNumber: 423,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0));
    };
    // Render rating filter - আগের ডিজাইনের মতো করে
    const renderRatingFilter = ()=>{
        const ratings = [
            {
                value: 5,
                label: "5 Star",
                count: 124,
                percentage: 70
            },
            {
                value: 4,
                label: "4 Star & Above",
                count: 52,
                percentage: 50
            },
            {
                value: 3,
                label: "3 Star & Above",
                count: 12,
                percentage: 35
            },
            {
                value: 2,
                label: "2 Star & Above",
                count: 5,
                percentage: 20
            },
            {
                value: 1,
                label: "1 Star & Above",
                count: 2,
                percentage: 5
            }
        ];
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
            children: ratings.map((rating)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex-align gap-8 position-relative mb-20",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                            className: "position-absolute w-100 h-100 cursor-pointer",
                            htmlFor: "rating".concat(rating.value),
                            children: " "
                        }, void 0, false, {
                            fileName: "[project]/src/components/ShopSection.jsx",
                            lineNumber: 471,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "common-check common-radio mb-0",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                className: "form-check-input",
                                type: "radio",
                                name: "flexRadioDefault",
                                id: "rating".concat(rating.value),
                                checked: selectedRating === rating.value,
                                onChange: ()=>handleRatingChange(rating.value)
                            }, void 0, false, {
                                fileName: "[project]/src/components/ShopSection.jsx",
                                lineNumber: 478,
                                columnNumber: 15
                            }, ("TURBOPACK compile-time value", void 0))
                        }, void 0, false, {
                            fileName: "[project]/src/components/ShopSection.jsx",
                            lineNumber: 477,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "progress w-100 bg-gray-100 rounded-pill h-8",
                            role: "progressbar",
                            "aria-label": "Basic example",
                            "aria-valuenow": rating.percentage,
                            "aria-valuemin": 0,
                            "aria-valuemax": 100,
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "progress-bar bg-main-600 rounded-pill",
                                style: {
                                    width: "".concat(rating.percentage, "%")
                                }
                            }, void 0, false, {
                                fileName: "[project]/src/components/ShopSection.jsx",
                                lineNumber: 495,
                                columnNumber: 15
                            }, ("TURBOPACK compile-time value", void 0))
                        }, void 0, false, {
                            fileName: "[project]/src/components/ShopSection.jsx",
                            lineNumber: 487,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex-align gap-4",
                            children: [
                                ...Array(5)
                            ].map((_, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "text-xs fw-medium d-flex",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                        className: "ph-fill ph-star ".concat(i < rating.value ? 'text-warning-600' : 'text-gray-400')
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ShopSection.jsx",
                                        lineNumber: 503,
                                        columnNumber: 19
                                    }, ("TURBOPACK compile-time value", void 0))
                                }, i, false, {
                                    fileName: "[project]/src/components/ShopSection.jsx",
                                    lineNumber: 502,
                                    columnNumber: 17
                                }, ("TURBOPACK compile-time value", void 0)))
                        }, void 0, false, {
                            fileName: "[project]/src/components/ShopSection.jsx",
                            lineNumber: 500,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "text-gray-900 flex-shrink-0",
                            children: rating.count
                        }, void 0, false, {
                            fileName: "[project]/src/components/ShopSection.jsx",
                            lineNumber: 507,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, rating.value, true, {
                    fileName: "[project]/src/components/ShopSection.jsx",
                    lineNumber: 470,
                    columnNumber: 11
                }, ("TURBOPACK compile-time value", void 0)))
        }, void 0, false);
    };
    // Render products
    const renderProducts = ()=>{
        if (!products || products.length === 0) {
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "col-12",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "text-center py-80",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                            className: "ph ph-magnifying-glass text-6xl text-gray-300 mb-16"
                        }, void 0, false, {
                            fileName: "[project]/src/components/ShopSection.jsx",
                            lineNumber: 521,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                            className: "text-gray-600 mb-8",
                            children: "No products found"
                        }, void 0, false, {
                            fileName: "[project]/src/components/ShopSection.jsx",
                            lineNumber: 522,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-gray-500",
                            children: "Try adjusting your search or filter"
                        }, void 0, false, {
                            fileName: "[project]/src/components/ShopSection.jsx",
                            lineNumber: 523,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/ShopSection.jsx",
                    lineNumber: 520,
                    columnNumber: 11
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/src/components/ShopSection.jsx",
                lineNumber: 519,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0));
        }
        return products.map((product)=>{
            var _product_default_variant, _product_default_variant1, _product_default_variant2, _product_images_, _product_images, _product_images_1, _product_images1, _product_default_variant3, _product_default_variant4, _product_default_variant5, _product_default_variant6;
            const stockPercentage = Math.min((((_product_default_variant = product.default_variant) === null || _product_default_variant === void 0 ? void 0 : _product_default_variant.sold) || product.sold || 0) / (((_product_default_variant1 = product.default_variant) === null || _product_default_variant1 === void 0 ? void 0 : _product_default_variant1.available_stock) || 1) * 100, 80);
            // Prepare discount info
            let discountBadge = null;
            let discountValue = null;
            if ((_product_default_variant2 = product.default_variant) === null || _product_default_variant2 === void 0 ? void 0 : _product_default_variant2.discount) {
                const discount = product.default_variant.discount;
                // If discount is an object, show value and type
                if (typeof discount === "object" && discount !== null) {
                    const discountLabel = "-".concat(discount.value).concat(discount.is_percentage ? "%" : "", " Off");
                    discountBadge = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "product-card__discount-badge badge bg-danger-600 text-white px-12 py-4 rounded-pill",
                        children: discountLabel
                    }, void 0, false, {
                        fileName: "[project]/src/components/ShopSection.jsx",
                        lineNumber: 544,
                        columnNumber: 13
                    }, ("TURBOPACK compile-time value", void 0));
                    discountValue = discount.value;
                } else {
                    // If discount is a number or string
                    const rawDiscountText = String(discount).trim();
                    const discountText = rawDiscountText.toLowerCase().includes("off") ? rawDiscountText : "".concat(rawDiscountText, " Off");
                    const discountLabel = discountText.startsWith("-") ? discountText : "-".concat(discountText);
                    discountBadge = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "product-card__discount-badge badge bg-danger-600 text-white px-12 py-4 rounded-pill",
                        children: discountLabel
                    }, void 0, false, {
                        fileName: "[project]/src/components/ShopSection.jsx",
                        lineNumber: 559,
                        columnNumber: 13
                    }, ("TURBOPACK compile-time value", void 0));
                    discountValue = discount;
                }
            }
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "".concat(grid ? 'col-12' : 'col-xxl-3 col-lg-4 col-sm-6 col-6'),
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "product-card h-100 p-16 border border-gray-100 hover-border-main-600 rounded-16 position-relative transition-2 hover-shadow-lg overflow-hidden",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            href: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$product$2d$url$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getProductUrl"])(product),
                            className: "product-card__thumb product-card__thumb--clean d-block bg-gray-50 position-relative overflow-hidden rounded-8",
                            style: {
                                height: grid ? '280px' : '220px'
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "product-card__image-frame w-100 h-100 d-flex align-items-center justify-content-center",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                        src: ((_product_images = product.images) === null || _product_images === void 0 ? void 0 : (_product_images_ = _product_images[0]) === null || _product_images_ === void 0 ? void 0 : _product_images_.image) || "/assets/images/thumbs/product-two-img1.png",
                                        alt: ((_product_images1 = product.images) === null || _product_images1 === void 0 ? void 0 : (_product_images_1 = _product_images1[0]) === null || _product_images_1 === void 0 ? void 0 : _product_images_1.alt_text) || product.name,
                                        className: "product-card__product-img",
                                        style: {
                                            width: '100%',
                                            height: '100%',
                                            maxWidth: '100%',
                                            maxHeight: '100%',
                                            objectFit: 'contain',
                                            objectPosition: 'center'
                                        },
                                        onError: (e)=>{
                                            e.target.onerror = null;
                                            e.target.src = "/assets/images/thumbs/product-two-img1.png";
                                        }
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ShopSection.jsx",
                                        lineNumber: 580,
                                        columnNumber: 17
                                    }, ("TURBOPACK compile-time value", void 0))
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ShopSection.jsx",
                                    lineNumber: 579,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0)),
                                (discountBadge || product.is_new) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "product-card__badge-layer",
                                    children: [
                                        discountBadge,
                                        product.is_new && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "product-card__new-badge badge bg-warning-600 text-white px-10 py-4 rounded-pill",
                                            children: "New"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/ShopSection.jsx",
                                            lineNumber: 605,
                                            columnNumber: 21
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/ShopSection.jsx",
                                    lineNumber: 602,
                                    columnNumber: 17
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/ShopSection.jsx",
                            lineNumber: 574,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "product-card__content mt-16",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h6", {
                                    className: "title text-lg fw-semibold mb-12",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        href: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$product$2d$url$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getProductUrl"])(product),
                                        className: "link text-gray-900 hover-text-main-600 text-line-2",
                                        tabIndex: 0,
                                        children: product.name
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ShopSection.jsx",
                                        lineNumber: 617,
                                        columnNumber: 17
                                    }, ("TURBOPACK compile-time value", void 0))
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ShopSection.jsx",
                                    lineNumber: 616,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0)),
                                product.store && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "product-card__store-line d-flex align-items-center gap-6 mb-10",
                                    children: [
                                        product.store.logo ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                            src: product.store.logo,
                                            alt: product.store.name,
                                            className: "rounded-circle flex-shrink-0",
                                            style: {
                                                width: 18,
                                                height: 18,
                                                objectFit: 'cover'
                                            }
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/ShopSection.jsx",
                                            lineNumber: 630,
                                            columnNumber: 21
                                        }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                            className: "ph ph-storefront text-main-600 flex-shrink-0",
                                            style: {
                                                fontSize: '14px'
                                            }
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/ShopSection.jsx",
                                            lineNumber: 637,
                                            columnNumber: 21
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-xs fw-medium text-gray-600 text-line-1",
                                            children: product.store.name
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/ShopSection.jsx",
                                            lineNumber: 639,
                                            columnNumber: 19
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/ShopSection.jsx",
                                    lineNumber: 628,
                                    columnNumber: 17
                                }, ("TURBOPACK compile-time value", void 0)),
                                product.default_variant && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mb-12 text-sm",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-gray-600 mb-4",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "fw-medium",
                                                children: "Variant:"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ShopSection.jsx",
                                                lineNumber: 649,
                                                columnNumber: 21
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            " ",
                                            product.default_variant.name
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/ShopSection.jsx",
                                        lineNumber: 648,
                                        columnNumber: 19
                                    }, ("TURBOPACK compile-time value", void 0))
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ShopSection.jsx",
                                    lineNumber: 647,
                                    columnNumber: 17
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex-align mb-16 gap-6",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-xs fw-medium text-gray-500",
                                            children: product.rating ? product.rating.toFixed(1) : '0.0'
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/ShopSection.jsx",
                                            lineNumber: 656,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "text-15 fw-medium text-warning-600 d-flex gap-1",
                                            children: [
                                                1,
                                                2,
                                                3,
                                                4,
                                                5
                                            ].map((star)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                    className: "".concat(star <= Math.floor(product.rating || 0) ? 'ph-fill' : 'ph', " ph-star ").concat(star <= Math.floor(product.rating || 0) ? '' : 'text-gray-400')
                                                }, star, false, {
                                                    fileName: "[project]/src/components/ShopSection.jsx",
                                                    lineNumber: 661,
                                                    columnNumber: 21
                                                }, ("TURBOPACK compile-time value", void 0)))
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/ShopSection.jsx",
                                            lineNumber: 659,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-xs fw-medium text-gray-500",
                                            children: [
                                                "(",
                                                product.review_count >= 1000 ? "".concat((product.review_count / 1000).toFixed(1), "k") : product.review_count || 0,
                                                ")"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/ShopSection.jsx",
                                            lineNumber: 667,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/ShopSection.jsx",
                                    lineNumber: 655,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mt-8 mb-16",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "progress w-100 bg-color-three rounded-pill h-4",
                                            role: "progressbar",
                                            "aria-label": "Basic example",
                                            "aria-valuenow": stockPercentage,
                                            "aria-valuemin": 0,
                                            "aria-valuemax": 100,
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "progress-bar bg-main-two-600 rounded-pill",
                                                style: {
                                                    width: "".concat(stockPercentage, "%")
                                                }
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ShopSection.jsx",
                                                lineNumber: 684,
                                                columnNumber: 19
                                            }, ("TURBOPACK compile-time value", void 0))
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/ShopSection.jsx",
                                            lineNumber: 676,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-gray-900 text-xs fw-medium mt-8",
                                            children: [
                                                "Sold: ",
                                                ((_product_default_variant3 = product.default_variant) === null || _product_default_variant3 === void 0 ? void 0 : _product_default_variant3.sold) || product.sold || 0,
                                                "/",
                                                ((_product_default_variant4 = product.default_variant) === null || _product_default_variant4 === void 0 ? void 0 : _product_default_variant4.stock) || 0
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/ShopSection.jsx",
                                            lineNumber: 689,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/ShopSection.jsx",
                                    lineNumber: 675,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "product-card__price my-20",
                                    children: [
                                        discountValue !== null && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-gray-400 text-md fw-semibold text-decoration-line-through me-8",
                                            children: [
                                                "৳",
                                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$money$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatMoney"])(product.default_variant.price)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/ShopSection.jsx",
                                            lineNumber: 697,
                                            columnNumber: 19
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-heading text-md fw-semibold",
                                            children: [
                                                "৳",
                                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$money$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatMoney"])(((_product_default_variant5 = product.default_variant) === null || _product_default_variant5 === void 0 ? void 0 : _product_default_variant5.final_price) || ((_product_default_variant6 = product.default_variant) === null || _product_default_variant6 === void 0 ? void 0 : _product_default_variant6.price), 'N/A'),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-gray-500 fw-normal",
                                                    children: " /Qty"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/ShopSection.jsx",
                                                    lineNumber: 703,
                                                    columnNumber: 19
                                                }, ("TURBOPACK compile-time value", void 0))
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/ShopSection.jsx",
                                            lineNumber: 701,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/ShopSection.jsx",
                                    lineNumber: 695,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    className: "btn btn-main w-100 py-12 px-24 rounded-8 d-flex align-items-center justify-content-center gap-8 fw-medium",
                                    onClick: (e)=>handleAddToCart(product, e),
                                    disabled: addingId === product.id,
                                    children: addingId === product.id ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "spinner-border spinner-border-sm me-2"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ShopSection.jsx",
                                                lineNumber: 716,
                                                columnNumber: 21
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            "Adding..."
                                        ]
                                    }, void 0, true) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                        children: [
                                            "Add To Cart ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                className: "ph ph-shopping-cart"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ShopSection.jsx",
                                                lineNumber: 721,
                                                columnNumber: 33
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, void 0, true)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ShopSection.jsx",
                                    lineNumber: 708,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/ShopSection.jsx",
                            lineNumber: 614,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/ShopSection.jsx",
                    lineNumber: 572,
                    columnNumber: 11
                }, ("TURBOPACK compile-time value", void 0))
            }, product.id, false, {
                fileName: "[project]/src/components/ShopSection.jsx",
                lineNumber: 568,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0));
        });
    };
    // Render store info card
    const renderStoreInfoCard = ()=>{
        if (!currentStore || !storeData) return null;
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "shop-sidebar__box border border-main-600 bg-main-50 rounded-16 p-24 mb-32",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "text-center pb-24 mb-24 border-bottom border-main-200",
                    children: [
                        storeData.logo ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mb-16 flex-center",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                src: storeData.logo,
                                alt: storeData.name,
                                className: "rounded-circle object-fit-cover",
                                style: {
                                    width: 100,
                                    height: 100
                                }
                            }, void 0, false, {
                                fileName: "[project]/src/components/ShopSection.jsx",
                                lineNumber: 742,
                                columnNumber: 15
                            }, ("TURBOPACK compile-time value", void 0))
                        }, void 0, false, {
                            fileName: "[project]/src/components/ShopSection.jsx",
                            lineNumber: 741,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mb-16 flex-center",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "d-flex align-items-center justify-content-center bg-white rounded-circle",
                                style: {
                                    width: 100,
                                    height: 100
                                },
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                    className: "ph ph-storefront text-main-600",
                                    style: {
                                        fontSize: '48px'
                                    }
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ShopSection.jsx",
                                    lineNumber: 752,
                                    columnNumber: 17
                                }, ("TURBOPACK compile-time value", void 0))
                            }, void 0, false, {
                                fileName: "[project]/src/components/ShopSection.jsx",
                                lineNumber: 751,
                                columnNumber: 15
                            }, ("TURBOPACK compile-time value", void 0))
                        }, void 0, false, {
                            fileName: "[project]/src/components/ShopSection.jsx",
                            lineNumber: 750,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h5", {
                            className: "mb-8 text-main-600",
                            children: storeData.name
                        }, void 0, false, {
                            fileName: "[project]/src/components/ShopSection.jsx",
                            lineNumber: 756,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0)),
                        storeData.city && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "text-sm text-gray-700 d-flex align-items-center justify-content-center gap-4",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                    className: "ph ph-map-pin"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ShopSection.jsx",
                                    lineNumber: 759,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0)),
                                storeData.city
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/ShopSection.jsx",
                            lineNumber: 758,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/ShopSection.jsx",
                    lineNumber: 739,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0)),
                storeData.description && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mb-20",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-sm text-gray-700 mb-0",
                        style: {
                            display: '-webkit-box',
                            WebkitLineClamp: 3,
                            WebkitBoxOrient: 'vertical',
                            overflow: 'hidden'
                        },
                        children: storeData.description
                    }, void 0, false, {
                        fileName: "[project]/src/components/ShopSection.jsx",
                        lineNumber: 768,
                        columnNumber: 13
                    }, ("TURBOPACK compile-time value", void 0))
                }, void 0, false, {
                    fileName: "[project]/src/components/ShopSection.jsx",
                    lineNumber: 767,
                    columnNumber: 11
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mb-20",
                    children: [
                        storeData.phone_number && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "d-flex align-items-center gap-12 mb-12",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "w-32 h-32 bg-white text-main-600 rounded-circle d-flex align-items-center justify-content-center flex-shrink-0",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                        className: "ph ph-phone"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ShopSection.jsx",
                                        lineNumber: 784,
                                        columnNumber: 17
                                    }, ("TURBOPACK compile-time value", void 0))
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ShopSection.jsx",
                                    lineNumber: 783,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-xs text-gray-600 d-block",
                                            children: "Phone"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/ShopSection.jsx",
                                            lineNumber: 787,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                            href: "tel:".concat(storeData.phone_number),
                                            className: "text-sm text-gray-900 hover-text-main-600",
                                            children: storeData.phone_number
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/ShopSection.jsx",
                                            lineNumber: 788,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/ShopSection.jsx",
                                    lineNumber: 786,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/ShopSection.jsx",
                            lineNumber: 782,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0)),
                        storeData.contact_email && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "d-flex align-items-center gap-12 mb-12",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "w-32 h-32 bg-white text-main-600 rounded-circle d-flex align-items-center justify-content-center flex-shrink-0",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                        className: "ph ph-envelope"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ShopSection.jsx",
                                        lineNumber: 798,
                                        columnNumber: 17
                                    }, ("TURBOPACK compile-time value", void 0))
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ShopSection.jsx",
                                    lineNumber: 797,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-xs text-gray-600 d-block",
                                            children: "Email"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/ShopSection.jsx",
                                            lineNumber: 801,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                            href: "mailto:".concat(storeData.contact_email),
                                            className: "text-sm text-gray-900 hover-text-main-600 text-break",
                                            children: storeData.contact_email
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/ShopSection.jsx",
                                            lineNumber: 802,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/ShopSection.jsx",
                                    lineNumber: 800,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/ShopSection.jsx",
                            lineNumber: 796,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0)),
                        storeData.address && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "d-flex align-items-start gap-12",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "w-32 h-32 bg-white text-main-600 rounded-circle d-flex align-items-center justify-content-center flex-shrink-0",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                        className: "ph ph-map-pin"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ShopSection.jsx",
                                        lineNumber: 812,
                                        columnNumber: 17
                                    }, ("TURBOPACK compile-time value", void 0))
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ShopSection.jsx",
                                    lineNumber: 811,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-xs text-gray-600 d-block",
                                            children: "Address"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/ShopSection.jsx",
                                            lineNumber: 815,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-sm text-gray-900",
                                            children: storeData.address
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/ShopSection.jsx",
                                            lineNumber: 816,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/ShopSection.jsx",
                                    lineNumber: 814,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/ShopSection.jsx",
                            lineNumber: 810,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/ShopSection.jsx",
                    lineNumber: 780,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    onClick: handleClearStoreFilter,
                    className: "btn btn-outline-main w-100 rounded-8 py-12",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                            className: "ph ph-x me-2"
                        }, void 0, false, {
                            fileName: "[project]/src/components/ShopSection.jsx",
                            lineNumber: 827,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0)),
                        "Clear Store Filter"
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/ShopSection.jsx",
                    lineNumber: 823,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0)),
                (storeData.facebook_url || storeData.twitter_url || storeData.website_url) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mt-20 pt-20 border-top border-main-200",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "text-sm text-gray-700 d-block mb-12 fw-medium",
                            children: "Follow Store"
                        }, void 0, false, {
                            fileName: "[project]/src/components/ShopSection.jsx",
                            lineNumber: 834,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "d-flex align-items-center gap-8 justify-content-center",
                            children: [
                                storeData.facebook_url && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                    href: storeData.facebook_url,
                                    target: "_blank",
                                    rel: "noopener noreferrer",
                                    className: "w-36 h-36 d-flex align-items-center justify-content-center bg-white text-main-600 rounded-circle hover-bg-main-600 hover-text-white transition",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                        className: "ph-fill ph-facebook-logo"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ShopSection.jsx",
                                        lineNumber: 843,
                                        columnNumber: 19
                                    }, ("TURBOPACK compile-time value", void 0))
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ShopSection.jsx",
                                    lineNumber: 837,
                                    columnNumber: 17
                                }, ("TURBOPACK compile-time value", void 0)),
                                storeData.twitter_url && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                    href: storeData.twitter_url,
                                    target: "_blank",
                                    rel: "noopener noreferrer",
                                    className: "w-36 h-36 d-flex align-items-center justify-content-center bg-white text-main-600 rounded-circle hover-bg-main-600 hover-text-white transition",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                        className: "ph-fill ph-twitter-logo"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ShopSection.jsx",
                                        lineNumber: 853,
                                        columnNumber: 19
                                    }, ("TURBOPACK compile-time value", void 0))
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ShopSection.jsx",
                                    lineNumber: 847,
                                    columnNumber: 17
                                }, ("TURBOPACK compile-time value", void 0)),
                                storeData.website_url && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                    href: storeData.website_url,
                                    target: "_blank",
                                    rel: "noopener noreferrer",
                                    className: "w-36 h-36 d-flex align-items-center justify-content-center bg-white text-main-600 rounded-circle hover-bg-main-600 hover-text-white transition",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                        className: "ph ph-globe"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ShopSection.jsx",
                                        lineNumber: 863,
                                        columnNumber: 19
                                    }, ("TURBOPACK compile-time value", void 0))
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ShopSection.jsx",
                                    lineNumber: 857,
                                    columnNumber: 17
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/ShopSection.jsx",
                            lineNumber: 835,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/ShopSection.jsx",
                    lineNumber: 833,
                    columnNumber: 11
                }, ("TURBOPACK compile-time value", void 0))
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/ShopSection.jsx",
            lineNumber: 737,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0));
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        id: "all-products",
        className: "jsx-2a30c202d76c3348" + " " + 'shop py-80',
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "jsx-2a30c202d76c3348" + " " + "side-overlay ".concat(active && "show")
            }, void 0, false, {
                fileName: "[project]/src/components/ShopSection.jsx",
                lineNumber: 875,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "jsx-2a30c202d76c3348" + " " + 'container container-lg',
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "jsx-2a30c202d76c3348" + " " + 'row',
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "jsx-2a30c202d76c3348" + " " + 'col-lg-3',
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "jsx-2a30c202d76c3348" + " " + "shop-sidebar ".concat(active && "active"),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: sidebarController,
                                        type: "button",
                                        className: "jsx-2a30c202d76c3348" + " " + 'shop-sidebar__close d-lg-none d-flex w-32 h-32 flex-center border border-gray-100 rounded-circle hover-bg-main-600 position-absolute end-0 me-10 mt-8 hover-text-white hover-border-main-600',
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                            className: "jsx-2a30c202d76c3348" + " " + 'ph ph-x'
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/ShopSection.jsx",
                                            lineNumber: 886,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0))
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ShopSection.jsx",
                                        lineNumber: 881,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    renderStoreInfoCard(),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "jsx-2a30c202d76c3348" + " " + 'shop-sidebar__box border border-gray-100 rounded-8 p-32 mb-32',
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h6", {
                                                className: "jsx-2a30c202d76c3348" + " " + 'text-xl border-bottom border-gray-100 pb-24 mb-24',
                                                children: "Product Category"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ShopSection.jsx",
                                                lineNumber: 894,
                                                columnNumber: 17
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            renderCategories()
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/ShopSection.jsx",
                                        lineNumber: 893,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "jsx-2a30c202d76c3348" + " " + 'shop-sidebar__box border border-gray-100 rounded-8 p-32 mb-32',
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h6", {
                                                className: "jsx-2a30c202d76c3348" + " " + 'text-xl border-bottom border-gray-100 pb-24 mb-24',
                                                children: "Filter by Price"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ShopSection.jsx",
                                                lineNumber: 902,
                                                columnNumber: 17
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "jsx-2a30c202d76c3348" + " " + 'custom--range',
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$slider$2f$dist$2f$es$2f$dev$2f$components$2f$ReactSlider$2f$ReactSlider$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                        className: "horizontal-slider",
                                                        thumbClassName: "example-thumb",
                                                        trackClassName: "example-track",
                                                        value: priceRange,
                                                        min: (filterOptions === null || filterOptions === void 0 ? void 0 : (_filterOptions_price_range = filterOptions.price_range) === null || _filterOptions_price_range === void 0 ? void 0 : _filterOptions_price_range.min) || 0,
                                                        max: (filterOptions === null || filterOptions === void 0 ? void 0 : (_filterOptions_price_range1 = filterOptions.price_range) === null || _filterOptions_price_range1 === void 0 ? void 0 : _filterOptions_price_range1.max) || 500000,
                                                        onChange: (value)=>setPriceRange(value),
                                                        ariaLabel: [
                                                            "Lower thumb",
                                                            "Upper thumb"
                                                        ],
                                                        ariaValuetext: (state)=>"Thumb value ".concat(state.valueNow),
                                                        renderThumb: (props, state)=>{
                                                            const { key, ...restProps } = props;
                                                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createElement"])("div", {
                                                                ...restProps,
                                                                key: state.index,
                                                                className: "jsx-2a30c202d76c3348" + " " + (restProps && restProps.className != null && restProps.className || ""),
                                                                __source: {
                                                                    fileName: "[project]/src/components/ShopSection.jsx",
                                                                    lineNumber: 919,
                                                                    columnNumber: 25
                                                                }
                                                            }, /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "jsx-2a30c202d76c3348" + " " + "thumb-value",
                                                                children: [
                                                                    "৳",
                                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$money$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatMoney"])(state.valueNow)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/ShopSection.jsx",
                                                                lineNumber: 920,
                                                                columnNumber: 27
                                                            }, void 0));
                                                        },
                                                        pearling: true,
                                                        minDistance: 100
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ShopSection.jsx",
                                                        lineNumber: 906,
                                                        columnNumber: 19
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "jsx-2a30c202d76c3348" + " " + 'flex-between gap-8 mt-32 mb-16',
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "jsx-2a30c202d76c3348" + " " + 'text-sm text-gray-600',
                                                                children: [
                                                                    "৳",
                                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$money$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatMoney"])(priceRange[0])
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/ShopSection.jsx",
                                                                lineNumber: 928,
                                                                columnNumber: 21
                                                            }, ("TURBOPACK compile-time value", void 0)),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "jsx-2a30c202d76c3348" + " " + 'text-sm text-gray-600',
                                                                children: [
                                                                    "৳",
                                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$money$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatMoney"])(priceRange[1])
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/ShopSection.jsx",
                                                                lineNumber: 929,
                                                                columnNumber: 21
                                                            }, ("TURBOPACK compile-time value", void 0))
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/ShopSection.jsx",
                                                        lineNumber: 927,
                                                        columnNumber: 19
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        type: "button",
                                                        onClick: handlePriceFilter,
                                                        className: "jsx-2a30c202d76c3348" + " " + 'btn btn-main h-40 w-100 flex-center',
                                                        children: "Apply Price Filter"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ShopSection.jsx",
                                                        lineNumber: 931,
                                                        columnNumber: 19
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/ShopSection.jsx",
                                                lineNumber: 905,
                                                columnNumber: 17
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/ShopSection.jsx",
                                        lineNumber: 901,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "jsx-2a30c202d76c3348" + " " + 'shop-sidebar__box border border-gray-100 rounded-8 p-32 mb-32',
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h6", {
                                                className: "jsx-2a30c202d76c3348" + " " + 'text-xl border-bottom border-gray-100 pb-24 mb-24',
                                                children: "Filter by Rating"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ShopSection.jsx",
                                                lineNumber: 943,
                                                columnNumber: 17
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            renderRatingFilter()
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/ShopSection.jsx",
                                        lineNumber: 942,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "jsx-2a30c202d76c3348" + " " + 'shop-sidebar__box border border-gray-100 rounded-8 p-32 mb-32',
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h6", {
                                                className: "jsx-2a30c202d76c3348" + " " + 'text-xl border-bottom border-gray-100 pb-24 mb-24',
                                                children: "Filter by Brand"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ShopSection.jsx",
                                                lineNumber: 951,
                                                columnNumber: 17
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            renderBrands()
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/ShopSection.jsx",
                                        lineNumber: 950,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "jsx-2a30c202d76c3348" + " " + 'shop-sidebar__box rounded-8 overflow-hidden',
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                            src: "/assets/images/thumbs/advertise-img1.png",
                                            alt: "Advertisement",
                                            className: "jsx-2a30c202d76c3348" + " " + 'w-100 rounded-8'
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/ShopSection.jsx",
                                            lineNumber: 959,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0))
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ShopSection.jsx",
                                        lineNumber: 958,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ShopSection.jsx",
                                lineNumber: 880,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0))
                        }, void 0, false, {
                            fileName: "[project]/src/components/ShopSection.jsx",
                            lineNumber: 879,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "jsx-2a30c202d76c3348" + " " + 'col-lg-9',
                            children: [
                                hasLocation ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        background: "rgba(41,158,96,0.07)",
                                        border: "1px solid rgba(41,158,96,0.2)",
                                        fontSize: "13px"
                                    },
                                    className: "jsx-2a30c202d76c3348" + " " + "d-flex align-items-center gap-10 px-16 py-10 rounded-10 mb-16",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                            style: {
                                                color: "var(--main-600)",
                                                fontSize: "16px"
                                            },
                                            className: "jsx-2a30c202d76c3348" + " " + "ph-fill ph-map-pin"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/ShopSection.jsx",
                                            lineNumber: 982,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            style: {
                                                color: "#2d4a3e"
                                            },
                                            className: "jsx-2a30c202d76c3348",
                                            children: "Showing nearest stores first"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/ShopSection.jsx",
                                            lineNumber: 983,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            onClick: handleClearLocation,
                                            style: {
                                                fontSize: "12px",
                                                color: "#666",
                                                padding: "2px 10px"
                                            },
                                            type: "button",
                                            className: "jsx-2a30c202d76c3348" + " " + "ms-auto btn btn-sm",
                                            children: "Clear location"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/ShopSection.jsx",
                                            lineNumber: 984,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/ShopSection.jsx",
                                    lineNumber: 974,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        background: "#f8f9fa",
                                        border: "1px solid #e8e8e8",
                                        fontSize: "13px"
                                    },
                                    className: "jsx-2a30c202d76c3348" + " " + "d-flex align-items-center gap-10 px-16 py-10 rounded-10 mb-16",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                            style: {
                                                color: "#999",
                                                fontSize: "16px"
                                            },
                                            className: "jsx-2a30c202d76c3348" + " " + "ph ph-map-pin"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/ShopSection.jsx",
                                            lineNumber: 1002,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "jsx-2a30c202d76c3348" + " " + "text-gray-500",
                                            children: "Sort by nearest store"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/ShopSection.jsx",
                                            lineNumber: 1003,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            onClick: handleUseLocation,
                                            disabled: locationStatus === "requesting",
                                            style: {
                                                fontSize: "12px",
                                                padding: "2px 12px"
                                            },
                                            type: "button",
                                            className: "jsx-2a30c202d76c3348" + " " + "ms-auto btn btn-sm btn-outline-main",
                                            children: locationStatus === "requesting" ? "Detecting..." : "Use my location"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/ShopSection.jsx",
                                            lineNumber: 1004,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/ShopSection.jsx",
                                    lineNumber: 994,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "jsx-2a30c202d76c3348" + " " + 'flex-between gap-16 flex-wrap mb-40',
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "jsx-2a30c202d76c3348" + " " + 'd-flex align-items-center gap-12 flex-wrap',
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "jsx-2a30c202d76c3348" + " " + 'text-gray-900 text-sm',
                                                    children: [
                                                        "Showing ",
                                                        startItem,
                                                        "-",
                                                        endItem,
                                                        " of ",
                                                        count,
                                                        " results"
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/ShopSection.jsx",
                                                    lineNumber: 1019,
                                                    columnNumber: 17
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                hasActiveFilters() && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    onClick: handleClearFilters,
                                                    type: "button",
                                                    className: "jsx-2a30c202d76c3348" + " " + 'btn btn-outline-main h-40 px-16 d-flex align-items-center gap-8 flex-shrink-0',
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                            className: "jsx-2a30c202d76c3348" + " " + 'ph ph-x-circle'
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/ShopSection.jsx",
                                                            lineNumber: 1029,
                                                            columnNumber: 21
                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                        "Clear Filters"
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/ShopSection.jsx",
                                                    lineNumber: 1024,
                                                    columnNumber: 19
                                                }, ("TURBOPACK compile-time value", void 0))
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/ShopSection.jsx",
                                            lineNumber: 1018,
                                            columnNumber: 15
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "jsx-2a30c202d76c3348" + " " + 'd-flex align-items-center gap-16 flex-wrap w-sm-100',
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                                                    onSubmit: handleSearchSubmit,
                                                    style: {
                                                        minWidth: 0,
                                                        maxWidth: '300px'
                                                    },
                                                    className: "jsx-2a30c202d76c3348" + " " + "d-flex flex-grow-1",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "jsx-2a30c202d76c3348" + " " + "input-group",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                type: "text",
                                                                placeholder: "Search products...",
                                                                value: searchValue,
                                                                onChange: (e)=>setSearchValue(e.target.value),
                                                                className: "jsx-2a30c202d76c3348" + " " + "form-control border-end-0 rounded-start-8"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/ShopSection.jsx",
                                                                lineNumber: 1042,
                                                                columnNumber: 21
                                                            }, ("TURBOPACK compile-time value", void 0)),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                type: "submit",
                                                                className: "jsx-2a30c202d76c3348" + " " + "btn btn-main rounded-end-8",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                                    className: "jsx-2a30c202d76c3348" + " " + "ph ph-magnifying-glass"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/ShopSection.jsx",
                                                                    lineNumber: 1053,
                                                                    columnNumber: 23
                                                                }, ("TURBOPACK compile-time value", void 0))
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/ShopSection.jsx",
                                                                lineNumber: 1049,
                                                                columnNumber: 21
                                                            }, ("TURBOPACK compile-time value", void 0))
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/ShopSection.jsx",
                                                        lineNumber: 1041,
                                                        columnNumber: 19
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/ShopSection.jsx",
                                                    lineNumber: 1036,
                                                    columnNumber: 17
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "jsx-2a30c202d76c3348" + " " + 'list-grid-btns d-flex align-items-center gap-8',
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            onClick: ()=>setGrid(false),
                                                            type: "button",
                                                            className: "jsx-2a30c202d76c3348" + " " + "w-44 h-44 d-flex align-items-center justify-content-center border rounded-6 text-lg ".concat(!grid ? "border-main-600 text-white bg-main-600" : "border-gray-100 text-gray-500"),
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                                className: "jsx-2a30c202d76c3348" + " " + 'ph ph-squares-four'
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/ShopSection.jsx",
                                                                lineNumber: 1067,
                                                                columnNumber: 21
                                                            }, ("TURBOPACK compile-time value", void 0))
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/ShopSection.jsx",
                                                            lineNumber: 1060,
                                                            columnNumber: 19
                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            onClick: ()=>setGrid(true),
                                                            type: "button",
                                                            className: "jsx-2a30c202d76c3348" + " " + "w-44 h-44 d-flex align-items-center justify-content-center border rounded-6 text-lg ".concat(grid ? "border-main-600 text-white bg-main-600" : "border-gray-100 text-gray-500"),
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                                className: "jsx-2a30c202d76c3348" + " " + 'ph-bold ph-list-dashes'
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/ShopSection.jsx",
                                                                lineNumber: 1076,
                                                                columnNumber: 21
                                                            }, ("TURBOPACK compile-time value", void 0))
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/ShopSection.jsx",
                                                            lineNumber: 1069,
                                                            columnNumber: 19
                                                        }, ("TURBOPACK compile-time value", void 0))
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/ShopSection.jsx",
                                                    lineNumber: 1059,
                                                    columnNumber: 17
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "jsx-2a30c202d76c3348" + " " + 'd-flex align-items-center gap-4',
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                            htmlFor: "sorting",
                                                            className: "jsx-2a30c202d76c3348" + " " + 'text-gray-500 text-sm flex-shrink-0',
                                                            children: "Sort by:"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/ShopSection.jsx",
                                                            lineNumber: 1082,
                                                            columnNumber: 19
                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                            id: "sorting",
                                                            style: {
                                                                width: 'auto',
                                                                minWidth: '120px'
                                                            },
                                                            onChange: handleSortChange,
                                                            value: sortParam === "-created_at" ? "latest" : sortParam === "variants__price" ? "price-low" : sortParam === "-variants__price" ? "price-high" : "popular",
                                                            className: "jsx-2a30c202d76c3348" + " " + 'form-select border-gray-100 rounded-6 py-8 px-12',
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                    value: "popular",
                                                                    className: "jsx-2a30c202d76c3348",
                                                                    children: "Popular"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/ShopSection.jsx",
                                                                    lineNumber: 1097,
                                                                    columnNumber: 21
                                                                }, ("TURBOPACK compile-time value", void 0)),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                    value: "latest",
                                                                    className: "jsx-2a30c202d76c3348",
                                                                    children: "Latest"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/ShopSection.jsx",
                                                                    lineNumber: 1098,
                                                                    columnNumber: 21
                                                                }, ("TURBOPACK compile-time value", void 0)),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                    value: "price-low",
                                                                    className: "jsx-2a30c202d76c3348",
                                                                    children: "Price: Low to High"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/ShopSection.jsx",
                                                                    lineNumber: 1099,
                                                                    columnNumber: 21
                                                                }, ("TURBOPACK compile-time value", void 0)),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                    value: "price-high",
                                                                    className: "jsx-2a30c202d76c3348",
                                                                    children: "Price: High to Low"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/ShopSection.jsx",
                                                                    lineNumber: 1100,
                                                                    columnNumber: 21
                                                                }, ("TURBOPACK compile-time value", void 0))
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/ShopSection.jsx",
                                                            lineNumber: 1085,
                                                            columnNumber: 19
                                                        }, ("TURBOPACK compile-time value", void 0))
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/ShopSection.jsx",
                                                    lineNumber: 1081,
                                                    columnNumber: 17
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    onClick: sidebarController,
                                                    type: "button",
                                                    className: "jsx-2a30c202d76c3348" + " " + 'w-44 h-44 d-lg-none d-flex align-items-center justify-content-center border border-gray-100 rounded-6 text-lg',
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                        className: "jsx-2a30c202d76c3348" + " " + 'ph-bold ph-funnel'
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ShopSection.jsx",
                                                        lineNumber: 1110,
                                                        columnNumber: 19
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/ShopSection.jsx",
                                                    lineNumber: 1105,
                                                    columnNumber: 17
                                                }, ("TURBOPACK compile-time value", void 0))
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/ShopSection.jsx",
                                            lineNumber: 1034,
                                            columnNumber: 15
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/ShopSection.jsx",
                                    lineNumber: 1017,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "jsx-2a30c202d76c3348" + " " + ((grid ? "list-view" : "") || ""),
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "jsx-2a30c202d76c3348" + " " + "row g-30 shop-products-grid",
                                        children: renderProducts()
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ShopSection.jsx",
                                        lineNumber: 1117,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0))
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ShopSection.jsx",
                                    lineNumber: 1116,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0)),
                                exclusiveProducts.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "jsx-2a30c202d76c3348" + " " + 'mt-60',
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "jsx-2a30c202d76c3348" + " " + 'flex-between gap-16 flex-wrap mb-24',
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h5", {
                                                    className: "jsx-2a30c202d76c3348" + " " + 'mb-0',
                                                    children: "RAKAMARI Exclusive Products"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/ShopSection.jsx",
                                                    lineNumber: 1126,
                                                    columnNumber: 19
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                    href: "/rokomari",
                                                    className: "text-main-600 fw-medium hover-text-decoration-underline",
                                                    children: "View All"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/ShopSection.jsx",
                                                    lineNumber: 1127,
                                                    columnNumber: 19
                                                }, ("TURBOPACK compile-time value", void 0))
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/ShopSection.jsx",
                                            lineNumber: 1125,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "jsx-2a30c202d76c3348" + " " + 'row g-30 shop-products-grid',
                                            children: exclusiveProducts.map((product)=>{
                                                const currentPrice = product.display_price || product.selling_price || product.regular_price || 0;
                                                const cardId = "exclusive-".concat(product.id);
                                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "jsx-2a30c202d76c3348" + " " + 'col-xxl-3 col-lg-4 col-sm-6 col-6',
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "jsx-2a30c202d76c3348" + " " + 'product-card h-100 p-16 border border-gray-100 hover-border-main-600 rounded-16 position-relative transition-2 hover-shadow-lg overflow-hidden',
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "jsx-2a30c202d76c3348" + " " + "position-absolute top-0 start-0 m-12 z-2",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "jsx-2a30c202d76c3348" + " " + 'badge bg-danger-600 text-white px-12 py-4 rounded-pill',
                                                                    children: "Exclusive"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/ShopSection.jsx",
                                                                    lineNumber: 1140,
                                                                    columnNumber: 29
                                                                }, ("TURBOPACK compile-time value", void 0))
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/ShopSection.jsx",
                                                                lineNumber: 1139,
                                                                columnNumber: 27
                                                            }, ("TURBOPACK compile-time value", void 0)),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                                href: "/exclusive/".concat(product.id),
                                                                className: "product-card__thumb product-card__thumb--clean d-block bg-gray-50 position-relative overflow-hidden rounded-8",
                                                                style: {
                                                                    height: '220px'
                                                                },
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "jsx-2a30c202d76c3348" + " " + "product-card__image-frame w-100 h-100 d-flex align-items-center justify-content-center",
                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                                        src: product.image_url || "/assets/images/thumbs/product-two-img1.png",
                                                                        alt: product.name,
                                                                        style: {
                                                                            maxWidth: '100%',
                                                                            maxHeight: '100%',
                                                                            objectFit: 'contain'
                                                                        },
                                                                        onError: (e)=>{
                                                                            e.target.onerror = null;
                                                                            e.target.src = "/assets/images/thumbs/product-two-img1.png";
                                                                        },
                                                                        className: "jsx-2a30c202d76c3348" + " " + "img-fluid max-h-100 object-fit-contain"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/ShopSection.jsx",
                                                                        lineNumber: 1150,
                                                                        columnNumber: 31
                                                                    }, ("TURBOPACK compile-time value", void 0))
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/ShopSection.jsx",
                                                                    lineNumber: 1149,
                                                                    columnNumber: 29
                                                                }, ("TURBOPACK compile-time value", void 0))
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/ShopSection.jsx",
                                                                lineNumber: 1144,
                                                                columnNumber: 27
                                                            }, ("TURBOPACK compile-time value", void 0)),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "jsx-2a30c202d76c3348" + " " + 'product-card__content mt-16',
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h6", {
                                                                        className: "jsx-2a30c202d76c3348" + " " + 'title text-lg fw-semibold mb-12',
                                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                                            href: "/exclusive/".concat(product.id),
                                                                            className: "link text-gray-900 hover-text-main-600 text-line-2",
                                                                            children: product.name
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/components/ShopSection.jsx",
                                                                            lineNumber: 1164,
                                                                            columnNumber: 31
                                                                        }, ("TURBOPACK compile-time value", void 0))
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/ShopSection.jsx",
                                                                        lineNumber: 1163,
                                                                        columnNumber: 29
                                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "jsx-2a30c202d76c3348" + " " + 'product-card__price my-20',
                                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "jsx-2a30c202d76c3348" + " " + 'text-heading text-md fw-semibold',
                                                                            children: [
                                                                                "৳",
                                                                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$money$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatMoney"])(currentPrice),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                    className: "jsx-2a30c202d76c3348" + " " + 'text-gray-500 fw-normal',
                                                                                    children: " /Qty"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/src/components/ShopSection.jsx",
                                                                                    lineNumber: 1174,
                                                                                    columnNumber: 33
                                                                                }, ("TURBOPACK compile-time value", void 0))
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/src/components/ShopSection.jsx",
                                                                            lineNumber: 1172,
                                                                            columnNumber: 31
                                                                        }, ("TURBOPACK compile-time value", void 0))
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/ShopSection.jsx",
                                                                        lineNumber: 1171,
                                                                        columnNumber: 29
                                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                        type: "button",
                                                                        onClick: (e)=>handleAddExclusiveToCart(product, e),
                                                                        disabled: addingId === cardId,
                                                                        className: "jsx-2a30c202d76c3348" + " " + 'btn btn-main w-100 py-12 px-24 rounded-8 d-flex align-items-center justify-content-center gap-8 fw-medium',
                                                                        children: addingId === cardId ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                    className: "jsx-2a30c202d76c3348" + " " + "spinner-border spinner-border-sm me-2"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/src/components/ShopSection.jsx",
                                                                                    lineNumber: 1185,
                                                                                    columnNumber: 35
                                                                                }, ("TURBOPACK compile-time value", void 0)),
                                                                                "Adding..."
                                                                            ]
                                                                        }, void 0, true) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                                                            children: [
                                                                                product.is_variable ? "Select Options" : "Add To Cart",
                                                                                " ",
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                                                    className: "jsx-2a30c202d76c3348" + " " + 'ph ph-shopping-cart'
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/src/components/ShopSection.jsx",
                                                                                    lineNumber: 1190,
                                                                                    columnNumber: 92
                                                                                }, ("TURBOPACK compile-time value", void 0))
                                                                            ]
                                                                        }, void 0, true)
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/ShopSection.jsx",
                                                                        lineNumber: 1177,
                                                                        columnNumber: 29
                                                                    }, ("TURBOPACK compile-time value", void 0))
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/ShopSection.jsx",
                                                                lineNumber: 1162,
                                                                columnNumber: 27
                                                            }, ("TURBOPACK compile-time value", void 0))
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/ShopSection.jsx",
                                                        lineNumber: 1138,
                                                        columnNumber: 25
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                }, cardId, false, {
                                                    fileName: "[project]/src/components/ShopSection.jsx",
                                                    lineNumber: 1137,
                                                    columnNumber: 23
                                                }, ("TURBOPACK compile-time value", void 0));
                                            })
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/ShopSection.jsx",
                                            lineNumber: 1131,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/ShopSection.jsx",
                                    lineNumber: 1124,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0)),
                                totalPages > 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "jsx-2a30c202d76c3348" + " " + "mt-60",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                        className: "jsx-2a30c202d76c3348" + " " + 'pagination flex-center flex-wrap gap-8',
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                className: "jsx-2a30c202d76c3348" + " " + 'page-item',
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    onClick: ()=>currentPg > 1 && handlePageChange(currentPg - 1),
                                                    disabled: currentPg <= 1,
                                                    className: "jsx-2a30c202d76c3348" + " " + 'page-link h-48 w-48 flex-center text-xl rounded-8 fw-medium text-neutral-600 border border-gray-100',
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                        className: "jsx-2a30c202d76c3348" + " " + 'ph-bold ph-arrow-left'
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ShopSection.jsx",
                                                        lineNumber: 1213,
                                                        columnNumber: 23
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/ShopSection.jsx",
                                                    lineNumber: 1208,
                                                    columnNumber: 21
                                                }, ("TURBOPACK compile-time value", void 0))
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ShopSection.jsx",
                                                lineNumber: 1207,
                                                columnNumber: 19
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            (()=>{
                                                const pages = [];
                                                const showPage = (num)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                        className: "jsx-2a30c202d76c3348" + " " + "page-item ".concat(currentPg === num ? 'active' : ''),
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            onClick: ()=>handlePageChange(num),
                                                            className: "jsx-2a30c202d76c3348" + " " + 'page-link h-48 w-48 flex-center text-md rounded-8 fw-medium text-neutral-600 border border-gray-100',
                                                            children: num
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/ShopSection.jsx",
                                                            lineNumber: 1221,
                                                            columnNumber: 25
                                                        }, ("TURBOPACK compile-time value", void 0))
                                                    }, num, false, {
                                                        fileName: "[project]/src/components/ShopSection.jsx",
                                                        lineNumber: 1220,
                                                        columnNumber: 23
                                                    }, ("TURBOPACK compile-time value", void 0));
                                                const showEllipsis = (key)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                        className: "jsx-2a30c202d76c3348" + " " + 'page-item',
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "jsx-2a30c202d76c3348" + " " + 'page-link h-48 w-48 flex-center text-md text-gray-400 border-0',
                                                            children: "..."
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/ShopSection.jsx",
                                                            lineNumber: 1231,
                                                            columnNumber: 25
                                                        }, ("TURBOPACK compile-time value", void 0))
                                                    }, key, false, {
                                                        fileName: "[project]/src/components/ShopSection.jsx",
                                                        lineNumber: 1230,
                                                        columnNumber: 23
                                                    }, ("TURBOPACK compile-time value", void 0));
                                                if (totalPages <= 5) {
                                                    for(let i = 1; i <= totalPages; i++)pages.push(showPage(i));
                                                } else {
                                                    pages.push(showPage(1));
                                                    if (currentPg > 3) pages.push(showEllipsis('start'));
                                                    const start = Math.max(2, currentPg - 1);
                                                    const end = Math.min(totalPages - 1, currentPg + 1);
                                                    for(let i = start; i <= end; i++)pages.push(showPage(i));
                                                    if (currentPg < totalPages - 2) pages.push(showEllipsis('end'));
                                                    pages.push(showPage(totalPages));
                                                }
                                                return pages;
                                            })(),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                className: "jsx-2a30c202d76c3348" + " " + 'page-item',
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    onClick: ()=>currentPg < totalPages && handlePageChange(currentPg + 1),
                                                    disabled: currentPg >= totalPages,
                                                    className: "jsx-2a30c202d76c3348" + " " + 'page-link h-48 w-48 flex-center text-xl rounded-8 fw-medium text-neutral-600 border border-gray-100',
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                        className: "jsx-2a30c202d76c3348" + " " + 'ph-bold ph-arrow-right'
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ShopSection.jsx",
                                                        lineNumber: 1255,
                                                        columnNumber: 23
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/ShopSection.jsx",
                                                    lineNumber: 1250,
                                                    columnNumber: 21
                                                }, ("TURBOPACK compile-time value", void 0))
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ShopSection.jsx",
                                                lineNumber: 1249,
                                                columnNumber: 19
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/ShopSection.jsx",
                                        lineNumber: 1206,
                                        columnNumber: 17
                                    }, ("TURBOPACK compile-time value", void 0))
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ShopSection.jsx",
                                    lineNumber: 1205,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/ShopSection.jsx",
                            lineNumber: 970,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/ShopSection.jsx",
                    lineNumber: 877,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/src/components/ShopSection.jsx",
                lineNumber: 876,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                id: "2a30c202d76c3348",
                children: ".product-card__thumb{display:block;position:relative;overflow:hidden}.product-card__image-frame{padding:2px}.product-card__badge-layer{z-index:3;pointer-events:none;justify-content:space-between;align-items:flex-start;gap:6px;display:flex;position:absolute;top:8px;left:8px;right:8px}.product-card__discount-badge,.product-card__new-badge{letter-spacing:0;white-space:nowrap;text-overflow:ellipsis;justify-content:center;align-items:center;min-height:24px;overflow:hidden;box-shadow:0 6px 14px rgba(24,24,27,.16);border-radius:999px!important;font-size:12px!important;font-weight:800!important;line-height:1!important;display:inline-flex!important}.product-card__discount-badge{max-width:calc(100% - 48px);color:#fff!important;background:#d92d20!important;padding:6px 10px!important}.product-card__thumb img,.product-card__product-img{width:100%;max-width:100%;height:100%;max-height:100%;transition:transform .3s;object-fit:contain!important;object-position:center!important}.product-card__thumb:hover img{transform:scale(1.05)}.img-fluid.max-h-100{margin:0 auto;display:block;width:100%!important;max-width:100%!important;height:100%!important;max-height:100%!important}.object-fit-contain{object-fit:contain!important}.text-line-2{-webkit-line-clamp:2;text-overflow:ellipsis;-webkit-box-orient:vertical;display:-webkit-box;overflow:hidden}.hover-shadow-lg{transition:all .3s}.hover-shadow-lg:hover{transform:translateY(-2px);box-shadow:0 10px 25px rgba(0,0,0,.1)!important}.list-view .product-card{flex-direction:row;display:flex}.list-view .product-card__thumb{flex:0 0 280px;height:280px}.list-view .product-card__content{flex:1;padding-left:20px}@media (max-width:768px){.list-view .product-card{flex-direction:column}.list-view .product-card__thumb{flex:none;width:100%;height:220px}.list-view .product-card__content{padding-left:0}}@media (max-width:576px){.shop-products-grid{--bs-gutter-x:10px;--bs-gutter-y:12px;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px 10px;width:calc(100vw - 24px)!important;max-width:calc(100vw - 24px)!important;margin-left:0!important;margin-right:0!important;display:grid!important}.shop-products-grid>[class*=col-]{width:100%!important;min-width:0!important;max-width:100%!important;padding-left:0!important;padding-right:0!important}.shop-products-grid .product-card{border-color:#d9efe4!important;border-radius:12px!important;width:100%!important;min-width:0!important;padding:8px!important;box-shadow:0 6px 18px rgba(12,36,24,.07)!important}.shop-products-grid .product-card__content,.shop-products-grid .product-card__store-line,.shop-products-grid .title,.shop-products-grid .title .link{min-width:0!important}.shop-products-grid .product-card:hover{transform:none}.shop-products-grid .product-card__thumb{background:#f6f8f7!important;border-radius:10px!important;height:168px!important}.shop-products-grid .product-card__image-frame{padding:2px!important}.shop-products-grid .product-card__store-line{margin-bottom:8px!important}.shop-products-grid .position-absolute.top-0.start-0{margin:7px!important}.shop-products-grid .product-card__badge-layer{top:7px;left:7px;right:7px}.shop-products-grid .product-card__discount-badge,.shop-products-grid .product-card__new-badge{white-space:nowrap;text-overflow:ellipsis;min-height:22px;line-height:1.1;overflow:hidden;padding:5px 8px!important;font-size:10px!important}.shop-products-grid .product-card__discount-badge{max-width:calc(100% - 42px)}.shop-products-grid .product-card__content{margin-top:10px!important}.shop-products-grid .title{min-height:36px;margin-bottom:8px!important}.shop-products-grid .title .link{font-weight:700;font-size:12px!important;line-height:1.45!important}.shop-products-grid .product-card__content .text-sm{margin-bottom:8px!important;font-size:11px!important}.shop-products-grid .flex-align.mb-16{flex-wrap:wrap;gap:3px!important;margin-bottom:9px!important}.shop-products-grid .text-15{font-size:12px!important}.shop-products-grid .mt-8.mb-16{display:none!important}.shop-products-grid .product-card__price{margin:10px 0 12px!important}.shop-products-grid .product-card__price .text-md{font-size:13px!important}.shop-products-grid .product-card__price .text-gray-500{font-size:10px!important}.shop-products-grid .btn-main{min-height:38px;line-height:1.2;border-radius:9px!important;padding:9px 8px!important;font-size:12px!important}.w-sm-100{width:100%!important}.w-sm-100 form{width:100%!important;max-width:100%!important}.list-grid-btns{display:none!important}}"
            }, void 0, false, void 0, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ShopSection.jsx",
        lineNumber: 874,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_s(ShopSection, "a1dM46Ewk6uN1NE8WnAbXv2TbiE=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$GeolocationContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGeolocation"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSearchParams"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$CartContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCart"]
    ];
});
_c = ShopSection;
const __TURBOPACK__default__export__ = ShopSection;
var _c;
__turbopack_context__.k.register(_c, "ShopSection");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/CategoryOthobaSection.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$CartContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/CartContext.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-hot-toast/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$product$2d$url$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/product-url.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$money$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/money.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
const getProductImage = (product)=>{
    var _product_images_, _product_images;
    return (product === null || product === void 0 ? void 0 : (_product_images = product.images) === null || _product_images === void 0 ? void 0 : (_product_images_ = _product_images[0]) === null || _product_images_ === void 0 ? void 0 : _product_images_.image) || (product === null || product === void 0 ? void 0 : product.image) || (product === null || product === void 0 ? void 0 : product.thumbnail) || "/assets/images/thumbs/product-two-img1.png";
};
const getPrice = (product)=>{
    var _product_default_variant, _product_default_variant1;
    var _product_default_variant_final_price, _ref, _ref1, _ref2, _ref3;
    return (_ref3 = (_ref2 = (_ref1 = (_ref = (_product_default_variant_final_price = product === null || product === void 0 ? void 0 : (_product_default_variant = product.default_variant) === null || _product_default_variant === void 0 ? void 0 : _product_default_variant.final_price) !== null && _product_default_variant_final_price !== void 0 ? _product_default_variant_final_price : product === null || product === void 0 ? void 0 : (_product_default_variant1 = product.default_variant) === null || _product_default_variant1 === void 0 ? void 0 : _product_default_variant1.price) !== null && _ref !== void 0 ? _ref : product === null || product === void 0 ? void 0 : product.display_price) !== null && _ref1 !== void 0 ? _ref1 : product === null || product === void 0 ? void 0 : product.selling_price) !== null && _ref2 !== void 0 ? _ref2 : product === null || product === void 0 ? void 0 : product.regular_price) !== null && _ref3 !== void 0 ? _ref3 : null;
};
const getOldPrice = (product)=>{
    var _product_default_variant, _product_default_variant1;
    const price = Number(product === null || product === void 0 ? void 0 : (_product_default_variant = product.default_variant) === null || _product_default_variant === void 0 ? void 0 : _product_default_variant.price);
    const finalPrice = Number(product === null || product === void 0 ? void 0 : (_product_default_variant1 = product.default_variant) === null || _product_default_variant1 === void 0 ? void 0 : _product_default_variant1.final_price);
    if (Number.isFinite(price) && Number.isFinite(finalPrice) && finalPrice < price) {
        return price;
    }
    return null;
};
const formatMoney = (value)=>{
    if (value === null || value === undefined || value === "") return "৳--";
    const numericValue = Number(value);
    if (!Number.isFinite(numericValue)) return value;
    return "৳".concat((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$money$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatMoney"])(numericValue));
};
const CategoryOthobaSection = (param)=>{
    let { categoryId, categoryName, parentCategoryName = categoryName, brands = [], subcategories = [], productsData, currentPage = 1, pageSize = 20, selectedSubcategory, selectedOrdering, routeMode = "category" } = param;
    _s();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const searchParams = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSearchParams"])();
    const { addToCart, refreshCart } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$CartContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCart"])();
    const [addingId, setAddingId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [minimumPrice, setMinimumPrice] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(searchParams.get('min_price') || '');
    const [maximumPrice, setMaximumPrice] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(searchParams.get('max_price') || '');
    const products = Array.from(new Map(((productsData === null || productsData === void 0 ? void 0 : productsData.results) || []).map((product)=>[
            product.id,
            product
        ])).values());
    const totalCount = (productsData === null || productsData === void 0 ? void 0 : productsData.count) || products.length;
    const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));
    const startItem = totalCount === 0 ? 0 : (currentPage - 1) * pageSize + 1;
    const endItem = Math.min(currentPage * pageSize, totalCount);
    const buildUrl = function() {
        let updates = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
        const params = new URLSearchParams(searchParams.toString());
        Object.entries(updates).forEach((param)=>{
            let [key, value] = param;
            if (value === null || value === undefined || value === "") {
                params.delete(key);
            } else {
                params.set(key, value);
            }
        });
        if (routeMode === "shop") {
            if (updates.supplier_product__subcategories) {
                params.delete("category");
            }
            if (updates.category) {
                params.delete("supplier_product__subcategories");
            }
        }
        const query = params.toString();
        const basePath = routeMode === "shop" ? "/shop" : "/category/".concat(categoryId);
        return "".concat(basePath).concat(query ? "?".concat(query) : "");
    };
    const handleSortChange = (event)=>{
        const value = event.target.value;
        router.push(buildUrl({
            ordering: value,
            page: null
        }));
    };
    const handlePageChange = (page)=>{
        router.push(buildUrl({
            page
        }));
    };
    const handleAddToCart = async (product)=>{
        var _product_default_variant;
        if (!(product === null || product === void 0 ? void 0 : (_product_default_variant = product.default_variant) === null || _product_default_variant === void 0 ? void 0 : _product_default_variant.id)) {
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].error("No variant available for this product.");
            return;
        }
        setAddingId(product.id);
        const result = await addToCart(product.default_variant.id, 1);
        setAddingId(null);
        if (result.success) {
            refreshCart();
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].success("Added to cart!");
        } else {
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].error(result.error || "Failed to add to cart");
        }
    };
    const pageNumbers = Array.from({
        length: totalPages
    }, (_, index)=>index + 1).filter((page)=>{
        if (totalPages <= 5) return true;
        return page === 1 || page === totalPages || Math.abs(page - currentPage) <= 1;
    });
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: "othoba-category",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "container container-lg",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "category-summary-bar",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            children: [
                                startItem,
                                "–",
                                endItem,
                                " of ",
                                totalCount,
                                " results for ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                    children: [
                                        "“",
                                        categoryName,
                                        "”"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/CategoryOthobaSection.jsx",
                                    lineNumber: 129,
                                    columnNumber: 67
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/CategoryOthobaSection.jsx",
                            lineNumber: 129,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                            children: [
                                "Sort by: ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                    "aria-label": "Sort products",
                                    value: selectedOrdering || '',
                                    onChange: handleSortChange,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                            value: "",
                                            children: "Featured"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/CategoryOthobaSection.jsx",
                                            lineNumber: 130,
                                            columnNumber: 121
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                            value: "-created_at",
                                            children: "Newest arrivals"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/CategoryOthobaSection.jsx",
                                            lineNumber: 130,
                                            columnNumber: 155
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                            value: "variants__price",
                                            children: "Price: Low to High"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/CategoryOthobaSection.jsx",
                                            lineNumber: 130,
                                            columnNumber: 207
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                            value: "-variants__price",
                                            children: "Price: High to Low"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/CategoryOthobaSection.jsx",
                                            lineNumber: 130,
                                            columnNumber: 266
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/CategoryOthobaSection.jsx",
                                    lineNumber: 130,
                                    columnNumber: 27
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/CategoryOthobaSection.jsx",
                            lineNumber: 130,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/CategoryOthobaSection.jsx",
                    lineNumber: 128,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "othoba-category__layout",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
                            className: "othoba-category__sidebar",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "category-filter-heading",
                                    children: "Refine your results"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/CategoryOthobaSection.jsx",
                                    lineNumber: 135,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "othoba-category__filter-box",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                            children: parentCategoryName || "Categories"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/CategoryOthobaSection.jsx",
                                            lineNumber: 138,
                                            columnNumber: 15
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            href: routeMode === "shop" ? buildUrl({
                                                category: categoryId,
                                                supplier_product__subcategories: null,
                                                page: null
                                            }) : "/category/".concat(categoryId),
                                            className: !selectedSubcategory ? "is-active" : "",
                                            children: [
                                                "All ",
                                                parentCategoryName
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/CategoryOthobaSection.jsx",
                                            lineNumber: 139,
                                            columnNumber: 15
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        subcategories.map((subcategory)=>{
                                            var _subcategory_customer_products_count, _ref;
                                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                href: routeMode === "shop" ? buildUrl({
                                                    supplier_product__subcategories: subcategory.id,
                                                    category: null,
                                                    page: null
                                                }) : buildUrl({
                                                    subcategory: subcategory.id,
                                                    page: null
                                                }),
                                                className: String(selectedSubcategory) === String(subcategory.id) ? "is-active" : "",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        children: subcategory.name
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/CategoryOthobaSection.jsx",
                                                        lineNumber: 167,
                                                        columnNumber: 19
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                                        children: (_ref = (_subcategory_customer_products_count = subcategory.customer_products_count) !== null && _subcategory_customer_products_count !== void 0 ? _subcategory_customer_products_count : subcategory.supplier_products_count) !== null && _ref !== void 0 ? _ref : 0
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/CategoryOthobaSection.jsx",
                                                        lineNumber: 168,
                                                        columnNumber: 19
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                ]
                                            }, subcategory.id, true, {
                                                fileName: "[project]/src/components/CategoryOthobaSection.jsx",
                                                lineNumber: 150,
                                                columnNumber: 17
                                            }, ("TURBOPACK compile-time value", void 0));
                                        })
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/CategoryOthobaSection.jsx",
                                    lineNumber: 137,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "othoba-category__filter-box",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                            children: "Shopping options"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/CategoryOthobaSection.jsx",
                                            lineNumber: 176,
                                            columnNumber: 15
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            href: buildUrl({
                                                ordering: "-created_at",
                                                page: null
                                            }),
                                            children: "New arrivals"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/CategoryOthobaSection.jsx",
                                            lineNumber: 177,
                                            columnNumber: 15
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            href: buildUrl({
                                                ordering: "variants__price",
                                                page: null
                                            }),
                                            children: "Price: Low to High"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/CategoryOthobaSection.jsx",
                                            lineNumber: 178,
                                            columnNumber: 15
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            href: buildUrl({
                                                ordering: "-variants__price",
                                                page: null
                                            }),
                                            children: "Price: High to Low"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/CategoryOthobaSection.jsx",
                                            lineNumber: 179,
                                            columnNumber: 15
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/CategoryOthobaSection.jsx",
                                    lineNumber: 175,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "othoba-category__filter-box",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                            children: "Customer Reviews"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/CategoryOthobaSection.jsx",
                                            lineNumber: 181,
                                            columnNumber: 58
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        [
                                            4,
                                            3,
                                            2,
                                            1
                                        ].map((rating)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                href: buildUrl({
                                                    min_rating: rating,
                                                    page: null
                                                }),
                                                "aria-label": "".concat(rating, " stars and up"),
                                                className: searchParams.get('min_rating') === String(rating) ? 'is-active' : '',
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "category-filter-stars",
                                                        children: [
                                                            '★'.repeat(rating),
                                                            '☆'.repeat(5 - rating)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/CategoryOthobaSection.jsx",
                                                        lineNumber: 181,
                                                        columnNumber: 293
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        children: "& Up"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/CategoryOthobaSection.jsx",
                                                        lineNumber: 181,
                                                        columnNumber: 382
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                ]
                                            }, rating, true, {
                                                fileName: "[project]/src/components/CategoryOthobaSection.jsx",
                                                lineNumber: 181,
                                                columnNumber: 108
                                            }, ("TURBOPACK compile-time value", void 0)))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/CategoryOthobaSection.jsx",
                                    lineNumber: 181,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "othoba-category__filter-box",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                            children: "Price"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/CategoryOthobaSection.jsx",
                                            lineNumber: 182,
                                            columnNumber: 58
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                                            className: "category-price-form",
                                            onSubmit: (event)=>{
                                                event.preventDefault();
                                                router.push(buildUrl({
                                                    min_price: minimumPrice,
                                                    max_price: maximumPrice,
                                                    page: null
                                                }));
                                            },
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                            children: [
                                                                "Min ৳",
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                    "aria-label": "Minimum price",
                                                                    type: "number",
                                                                    min: "0",
                                                                    value: minimumPrice,
                                                                    onChange: (event)=>setMinimumPrice(event.target.value)
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/CategoryOthobaSection.jsx",
                                                                    lineNumber: 182,
                                                                    columnNumber: 254
                                                                }, ("TURBOPACK compile-time value", void 0))
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/CategoryOthobaSection.jsx",
                                                            lineNumber: 182,
                                                            columnNumber: 242
                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                            children: [
                                                                "Max ৳",
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                    "aria-label": "Maximum price",
                                                                    type: "number",
                                                                    min: minimumPrice || 0,
                                                                    value: maximumPrice,
                                                                    onChange: (event)=>setMaximumPrice(event.target.value)
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/CategoryOthobaSection.jsx",
                                                                    lineNumber: 182,
                                                                    columnNumber: 407
                                                                }, ("TURBOPACK compile-time value", void 0))
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/CategoryOthobaSection.jsx",
                                                            lineNumber: 182,
                                                            columnNumber: 395
                                                        }, ("TURBOPACK compile-time value", void 0))
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/CategoryOthobaSection.jsx",
                                                    lineNumber: 182,
                                                    columnNumber: 237
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    type: "submit",
                                                    children: "Apply price"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/CategoryOthobaSection.jsx",
                                                    lineNumber: 182,
                                                    columnNumber: 570
                                                }, ("TURBOPACK compile-time value", void 0))
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/CategoryOthobaSection.jsx",
                                            lineNumber: 182,
                                            columnNumber: 72
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/CategoryOthobaSection.jsx",
                                    lineNumber: 182,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0)),
                                brands.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "othoba-category__filter-box",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                            children: "Brands"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/CategoryOthobaSection.jsx",
                                            lineNumber: 183,
                                            columnNumber: 80
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        brands.map((brand)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                href: buildUrl({
                                                    brand: brand.id,
                                                    page: null
                                                }),
                                                className: searchParams.get('brand') === String(brand.id) ? 'is-active' : '',
                                                children: brand.name
                                            }, brand.id, false, {
                                                fileName: "[project]/src/components/CategoryOthobaSection.jsx",
                                                lineNumber: 183,
                                                columnNumber: 116
                                            }, ("TURBOPACK compile-time value", void 0)))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/CategoryOthobaSection.jsx",
                                    lineNumber: 183,
                                    columnNumber: 35
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "othoba-category__filter-box",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            href: buildUrl({
                                                min_price: null,
                                                max_price: null,
                                                min_rating: null,
                                                brand: null,
                                                ordering: null,
                                                page: null
                                            }),
                                            children: "Clear filters"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/CategoryOthobaSection.jsx",
                                            lineNumber: 184,
                                            columnNumber: 58
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            href: "/shop",
                                            children: "All departments"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/CategoryOthobaSection.jsx",
                                            lineNumber: 184,
                                            columnNumber: 184
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/CategoryOthobaSection.jsx",
                                    lineNumber: 184,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/CategoryOthobaSection.jsx",
                            lineNumber: 134,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "othoba-category__content",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "category-results-heading",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                            style: {
                                                fontSize: "20px",
                                                fontWeight: 700,
                                                marginBottom: "4px"
                                            },
                                            children: categoryName || parentCategoryName || "Results"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/CategoryOthobaSection.jsx",
                                            lineNumber: 188,
                                            columnNumber: 55
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            children: [
                                                "Explore ",
                                                parentCategoryName,
                                                ". Check each product page for available options and details."
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/CategoryOthobaSection.jsx",
                                            lineNumber: 188,
                                            columnNumber: 180
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/CategoryOthobaSection.jsx",
                                    lineNumber: 188,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "othoba-category__toolbar",
                                    style: {
                                        display: 'none'
                                    },
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: [
                                                "Showing ",
                                                startItem,
                                                " - ",
                                                endItem,
                                                " of ",
                                                totalCount,
                                                " Products"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/CategoryOthobaSection.jsx",
                                            lineNumber: 190,
                                            columnNumber: 15
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                            children: [
                                                "Sort by",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                    value: selectedOrdering || "",
                                                    onChange: handleSortChange,
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                            value: "",
                                                            children: "Select"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/CategoryOthobaSection.jsx",
                                                            lineNumber: 196,
                                                            columnNumber: 19
                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                            value: "-created_at",
                                                            children: "Newest"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/CategoryOthobaSection.jsx",
                                                            lineNumber: 197,
                                                            columnNumber: 19
                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                            value: "variants__price",
                                                            children: "Price: Low to High"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/CategoryOthobaSection.jsx",
                                                            lineNumber: 198,
                                                            columnNumber: 19
                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                            value: "-variants__price",
                                                            children: "Price: High to Low"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/CategoryOthobaSection.jsx",
                                                            lineNumber: 199,
                                                            columnNumber: 19
                                                        }, ("TURBOPACK compile-time value", void 0))
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/CategoryOthobaSection.jsx",
                                                    lineNumber: 195,
                                                    columnNumber: 17
                                                }, ("TURBOPACK compile-time value", void 0))
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/CategoryOthobaSection.jsx",
                                            lineNumber: 193,
                                            columnNumber: 15
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/CategoryOthobaSection.jsx",
                                    lineNumber: 189,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0)),
                                products.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "othoba-category__empty",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                            className: "ph ph-package"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/CategoryOthobaSection.jsx",
                                            lineNumber: 206,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                            children: "No products found"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/CategoryOthobaSection.jsx",
                                            lineNumber: 207,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            children: "Try another subcategory or clear filters."
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/CategoryOthobaSection.jsx",
                                            lineNumber: 208,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/CategoryOthobaSection.jsx",
                                    lineNumber: 205,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "othoba-category__grid",
                                    children: products.map((product)=>{
                                        var _product_default_variant, _product_default_variant1, _product_default_variant2, _product_default_variant3, _product_default_variant4;
                                        const price = getPrice(product);
                                        const oldPrice = getOldPrice(product);
                                        const rating = Number(product.rating || 0).toFixed(1);
                                        const reviews = product.review_count || product.reviews || 0;
                                        var _product_default_variant_stock, _ref, _product_default_variant_stock1, _ref1;
                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                                            className: "othoba-product",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                    href: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$product$2d$url$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getProductUrl"])(product),
                                                    className: "othoba-product__media",
                                                    children: [
                                                        oldPrice && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "category-deal-badge",
                                                            children: "Limited time deal"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/CategoryOthobaSection.jsx",
                                                            lineNumber: 221,
                                                            columnNumber: 38
                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                            src: getProductImage(product),
                                                            alt: product.name,
                                                            width: 420,
                                                            height: 480,
                                                            loading: "lazy",
                                                            onError: (event)=>{
                                                                event.currentTarget.src = "/assets/images/thumbs/product-two-img1.png";
                                                            }
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/CategoryOthobaSection.jsx",
                                                            lineNumber: 222,
                                                            columnNumber: 25
                                                        }, ("TURBOPACK compile-time value", void 0))
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/CategoryOthobaSection.jsx",
                                                    lineNumber: 220,
                                                    columnNumber: 23
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "othoba-product__body",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                            href: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$product$2d$url$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getProductUrl"])(product),
                                                            className: "othoba-product__title",
                                                            children: product.name
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/CategoryOthobaSection.jsx",
                                                            lineNumber: 235,
                                                            columnNumber: 25
                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                        product.short_description && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "category-product-description",
                                                            children: product.short_description.replace(/<[^>]*>/g, '')
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/CategoryOthobaSection.jsx",
                                                            lineNumber: 238,
                                                            columnNumber: 55
                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                        Number(reviews) > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "othoba-product__rating",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    children: rating
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/CategoryOthobaSection.jsx",
                                                                    lineNumber: 240,
                                                                    columnNumber: 27
                                                                }, ("TURBOPACK compile-time value", void 0)),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                                    className: "ph-fill ph-star"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/CategoryOthobaSection.jsx",
                                                                    lineNumber: 241,
                                                                    columnNumber: 27
                                                                }, ("TURBOPACK compile-time value", void 0)),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    children: [
                                                                        "(",
                                                                        reviews,
                                                                        ")"
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/components/CategoryOthobaSection.jsx",
                                                                    lineNumber: 242,
                                                                    columnNumber: 27
                                                                }, ("TURBOPACK compile-time value", void 0))
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/CategoryOthobaSection.jsx",
                                                            lineNumber: 239,
                                                            columnNumber: 48
                                                        }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "category-review-note",
                                                            children: "View product details"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/CategoryOthobaSection.jsx",
                                                            lineNumber: 243,
                                                            columnNumber: 34
                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "othoba-product__price",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                                    children: formatMoney(price)
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/CategoryOthobaSection.jsx",
                                                                    lineNumber: 245,
                                                                    columnNumber: 27
                                                                }, ("TURBOPACK compile-time value", void 0)),
                                                                oldPrice && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("del", {
                                                                    children: formatMoney(oldPrice)
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/CategoryOthobaSection.jsx",
                                                                    lineNumber: 246,
                                                                    columnNumber: 40
                                                                }, ("TURBOPACK compile-time value", void 0))
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/CategoryOthobaSection.jsx",
                                                            lineNumber: 244,
                                                            columnNumber: 25
                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                        oldPrice && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "category-savings",
                                                            children: [
                                                                "Save ",
                                                                formatMoney(Number(oldPrice) - Number(price))
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/CategoryOthobaSection.jsx",
                                                            lineNumber: 248,
                                                            columnNumber: 38
                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "category-availability",
                                                            children: Number((_ref = (_product_default_variant_stock = (_product_default_variant = product.default_variant) === null || _product_default_variant === void 0 ? void 0 : _product_default_variant.stock) !== null && _product_default_variant_stock !== void 0 ? _product_default_variant_stock : (_product_default_variant1 = product.default_variant) === null || _product_default_variant1 === void 0 ? void 0 : _product_default_variant1.available_stock) !== null && _ref !== void 0 ? _ref : 1) > 0 ? 'Available to order' : 'Currently unavailable'
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/CategoryOthobaSection.jsx",
                                                            lineNumber: 249,
                                                            columnNumber: 25
                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "othoba-product__actions",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                type: "button",
                                                                "aria-label": "Add to cart",
                                                                onClick: ()=>handleAddToCart(product),
                                                                disabled: addingId === product.id || !((_product_default_variant2 = product.default_variant) === null || _product_default_variant2 === void 0 ? void 0 : _product_default_variant2.id) || Number((_ref1 = (_product_default_variant_stock1 = (_product_default_variant3 = product.default_variant) === null || _product_default_variant3 === void 0 ? void 0 : _product_default_variant3.stock) !== null && _product_default_variant_stock1 !== void 0 ? _product_default_variant_stock1 : (_product_default_variant4 = product.default_variant) === null || _product_default_variant4 === void 0 ? void 0 : _product_default_variant4.available_stock) !== null && _ref1 !== void 0 ? _ref1 : 1) <= 0,
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                                        className: addingId === product.id ? "ph ph-spinner" : "ph ph-shopping-cart-simple"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/CategoryOthobaSection.jsx",
                                                                        lineNumber: 257,
                                                                        columnNumber: 29
                                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                                    addingId === product.id ? "Adding…" : "Add to cart"
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/CategoryOthobaSection.jsx",
                                                                lineNumber: 251,
                                                                columnNumber: 27
                                                            }, ("TURBOPACK compile-time value", void 0))
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/CategoryOthobaSection.jsx",
                                                            lineNumber: 250,
                                                            columnNumber: 25
                                                        }, ("TURBOPACK compile-time value", void 0))
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/CategoryOthobaSection.jsx",
                                                    lineNumber: 234,
                                                    columnNumber: 23
                                                }, ("TURBOPACK compile-time value", void 0))
                                            ]
                                        }, product.id, true, {
                                            fileName: "[project]/src/components/CategoryOthobaSection.jsx",
                                            lineNumber: 219,
                                            columnNumber: 21
                                        }, ("TURBOPACK compile-time value", void 0));
                                    })
                                }, void 0, false, {
                                    fileName: "[project]/src/components/CategoryOthobaSection.jsx",
                                    lineNumber: 211,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0)),
                                subcategories.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                                    className: "category-related",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                            children: [
                                                "Explore more in ",
                                                parentCategoryName
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/CategoryOthobaSection.jsx",
                                            lineNumber: 274,
                                            columnNumber: 80
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            children: "Find your next favourite by department."
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/CategoryOthobaSection.jsx",
                                            lineNumber: 274,
                                            columnNumber: 125
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            children: subcategories.map((subcategory)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                    href: routeMode === 'shop' ? buildUrl({
                                                        supplier_product__subcategories: subcategory.id,
                                                        category: null,
                                                        page: null
                                                    }) : buildUrl({
                                                        subcategory: subcategory.id,
                                                        page: null
                                                    }),
                                                    children: [
                                                        subcategory.image && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                            src: subcategory.image,
                                                            alt: subcategory.name,
                                                            width: 240,
                                                            height: 180,
                                                            loading: "lazy"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/CategoryOthobaSection.jsx",
                                                            lineNumber: 274,
                                                            columnNumber: 423
                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                            children: subcategory.name
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/CategoryOthobaSection.jsx",
                                                            lineNumber: 274,
                                                            columnNumber: 518
                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            children: "Shop now →"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/CategoryOthobaSection.jsx",
                                                            lineNumber: 274,
                                                            columnNumber: 553
                                                        }, ("TURBOPACK compile-time value", void 0))
                                                    ]
                                                }, subcategory.id, true, {
                                                    fileName: "[project]/src/components/CategoryOthobaSection.jsx",
                                                    lineNumber: 274,
                                                    columnNumber: 210
                                                }, ("TURBOPACK compile-time value", void 0)))
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/CategoryOthobaSection.jsx",
                                            lineNumber: 274,
                                            columnNumber: 171
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/CategoryOthobaSection.jsx",
                                    lineNumber: 274,
                                    columnNumber: 42
                                }, ("TURBOPACK compile-time value", void 0)),
                                totalPages > 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                                    className: "othoba-category__pagination",
                                    "aria-label": "Pagination",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            disabled: currentPage <= 1,
                                            onClick: ()=>handlePageChange(currentPage - 1),
                                            children: "Prev"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/CategoryOthobaSection.jsx",
                                            lineNumber: 277,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        pageNumbers.map((page, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].Fragment, {
                                                children: [
                                                    index > 0 && page - pageNumbers[index - 1] > 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        children: "..."
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/CategoryOthobaSection.jsx",
                                                        lineNumber: 286,
                                                        columnNumber: 72
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        type: "button",
                                                        className: page === currentPage ? "is-active" : "",
                                                        onClick: ()=>handlePageChange(page),
                                                        children: page
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/CategoryOthobaSection.jsx",
                                                        lineNumber: 287,
                                                        columnNumber: 21
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                ]
                                            }, page, true, {
                                                fileName: "[project]/src/components/CategoryOthobaSection.jsx",
                                                lineNumber: 285,
                                                columnNumber: 19
                                            }, ("TURBOPACK compile-time value", void 0))),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            disabled: currentPage >= totalPages,
                                            onClick: ()=>handlePageChange(currentPage + 1),
                                            children: "Next"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/CategoryOthobaSection.jsx",
                                            lineNumber: 296,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/CategoryOthobaSection.jsx",
                                    lineNumber: 276,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/CategoryOthobaSection.jsx",
                            lineNumber: 187,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/CategoryOthobaSection.jsx",
                    lineNumber: 133,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0))
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/CategoryOthobaSection.jsx",
            lineNumber: 127,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/src/components/CategoryOthobaSection.jsx",
        lineNumber: 126,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_s(CategoryOthobaSection, "qX4rStK7/K1+lr3rBk2HAzM+dyg=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSearchParams"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$CartContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCart"]
    ];
});
_c = CategoryOthobaSection;
const __TURBOPACK__default__export__ = CategoryOthobaSection;
var _c;
__turbopack_context__.k.register(_c, "CategoryOthobaSection");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/helper/ColorInit.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
'use client';
;
const ColorInit = (param)=>{
    let { color } = param;
    _s();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ColorInit.useEffect": ()=>{
            if (color === true) {
                // localStorage.setItem('theme', 'color-two');
                document.documentElement.classList.add('color-one');
            } else {
                document.documentElement.classList.remove('color-one');
            }
        }
    }["ColorInit.useEffect"], [
        color
    ]);
    return null;
};
_s(ColorInit, "OD7bBpZva5O2jO+Puf00hKivP7c=");
_c = ColorInit;
const __TURBOPACK__default__export__ = ColorInit;
var _c;
__turbopack_context__.k.register(_c, "ColorInit");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/helper/ScrollToTopInit.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$scroll$2d$to$2d$top$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-scroll-to-top/dist/index.js [app-client] (ecmascript)");
"use client";
;
;
const ScrollToTopInit = (param)=>{
    let { color } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$scroll$2d$to$2d$top$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            smooth: true,
            color: color
        }, void 0, false, {
            fileName: "[project]/src/helper/ScrollToTopInit.jsx",
            lineNumber: 8,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false);
};
_c = ScrollToTopInit;
const __TURBOPACK__default__export__ = ScrollToTopInit;
var _c;
__turbopack_context__.k.register(_c, "ScrollToTopInit");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_7305339f._.js.map