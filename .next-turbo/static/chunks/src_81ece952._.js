(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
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
"[project]/src/components/OptimizedImage.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>OptimizedImage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/image.js [app-client] (ecmascript)");
;
;
const optimizedHosts = new Set([
    "api.hetdcl.com",
    "backend.droploo.com",
    "sobarbazarbd.com"
]);
function OptimizedImage(param) {
    let { src, alt = "", width = 320, height = 320, sizes = "(max-width: 575px) 50vw, (max-width: 1199px) 33vw, 240px", ...props } = param;
    const source = typeof src === "string" && src ? src : "/assets/images/thumbs/product-two-img1.png";
    let canOptimize = source.startsWith("/") && !source.startsWith("//");
    try {
        const url = new URL(source);
        canOptimize = url.protocol === "https:" && optimizedHosts.has(url.hostname);
    } catch (e) {}
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
        ...props,
        src: source,
        alt: alt,
        width: width,
        height: height,
        sizes: sizes,
        unoptimized: !canOptimize
    }, void 0, false, {
        fileName: "[project]/src/components/OptimizedImage.jsx",
        lineNumber: 12,
        columnNumber: 10
    }, this);
}
_c = OptimizedImage;
var _c;
__turbopack_context__.k.register(_c, "OptimizedImage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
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
"[project]/src/components/ProductTabSection.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ProductCard",
    ()=>ProductCard,
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$OptimizedImage$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/OptimizedImage.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$CartContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/CartContext.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$metaPixel$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/metaPixel.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dataLayer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/dataLayer.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-hot-toast/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$product$2d$url$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/product-url.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$money$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/money.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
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
const ProductCard = (param)=>{
    let { product, color = "main-600", badgeColors } = param;
    var _images_;
    _s();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const { addToCart, addDropshippingToCart, refreshCart } = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$CartContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCart"] ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$CartContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCart"])() : {
        addToCart: async ()=>({
                success: false
            }),
        addDropshippingToCart: async ()=>({
                success: false
            }),
        refreshCart: ()=>{}
    };
    const [addingId, setAddingId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const { name, brand, default_variant, images, store, badge } = product;
    const isExclusive = Boolean(product === null || product === void 0 ? void 0 : product.is_exclusive);
    var _product_exclusive_id, _ref;
    const exclusiveId = Number((_ref = (_product_exclusive_id = product === null || product === void 0 ? void 0 : product.exclusive_id) !== null && _product_exclusive_id !== void 0 ? _product_exclusive_id : product === null || product === void 0 ? void 0 : product.exclusive_product_id) !== null && _ref !== void 0 ? _ref : String((product === null || product === void 0 ? void 0 : product.id) || "").replace("exclusive-", ""));
    const detailUrl = isExclusive && Number.isFinite(exclusiveId) && exclusiveId > 0 ? "/exclusive/".concat(exclusiveId) : (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$product$2d$url$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getProductUrl"])(product);
    const imageUrl = (images === null || images === void 0 ? void 0 : (_images_ = images[0]) === null || _images_ === void 0 ? void 0 : _images_.image) || "https://via.placeholder.com/200x200?text=No+Image";
    var _product_rating;
    const rating = (_product_rating = product.rating) !== null && _product_rating !== void 0 ? _product_rating : 4.5;
    var _product_reviews;
    const reviews = (_product_reviews = product.reviews) !== null && _product_reviews !== void 0 ? _product_reviews : 32;
    const handleProductClick = ()=>{
        router.push(detailUrl);
    };
    const handleAddToCart = async (e)=>{
        var _images_;
        e.stopPropagation();
        if (isExclusive) {
            var _product_product_images;
            if ((product === null || product === void 0 ? void 0 : product.is_variable) && ((product === null || product === void 0 ? void 0 : (_product_product_images = product.product_images) === null || _product_product_images === void 0 ? void 0 : _product_product_images.length) || 0) > 0) {
                router.push(detailUrl);
                return;
            }
            if (!Number.isFinite(exclusiveId) || exclusiveId <= 0) {
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].error("Exclusive product is not ready yet.");
                return;
            }
            var _default_variant_final_price, _ref, _ref1, _ref2, _ref3;
            const unitPrice = (_ref3 = (_ref2 = (_ref1 = (_ref = (_default_variant_final_price = default_variant === null || default_variant === void 0 ? void 0 : default_variant.final_price) !== null && _default_variant_final_price !== void 0 ? _default_variant_final_price : default_variant === null || default_variant === void 0 ? void 0 : default_variant.price) !== null && _ref !== void 0 ? _ref : product === null || product === void 0 ? void 0 : product.display_price) !== null && _ref1 !== void 0 ? _ref1 : product === null || product === void 0 ? void 0 : product.selling_price) !== null && _ref2 !== void 0 ? _ref2 : product === null || product === void 0 ? void 0 : product.regular_price) !== null && _ref3 !== void 0 ? _ref3 : 0;
            setAddingId(product.id);
            const result = await addDropshippingToCart({
                productId: exclusiveId,
                droplooImageId: null,
                size: "",
                color: "",
                unitPrice,
                quantity: 1
            });
            setAddingId(null);
            if (result.success) {
                refreshCart();
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].success("Added to cart!");
            } else {
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].error(result.error || "Failed to add to cart");
            }
            return;
        }
        if (!(default_variant === null || default_variant === void 0 ? void 0 : default_variant.id)) {
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].error("No variant available for this product.");
            return;
        }
        // Capture position before async call
        const btnRect = e.currentTarget.getBoundingClientRect();
        const flyStartX = btnRect.left + btnRect.width / 2;
        const flyStartY = btnRect.top;
        const flyImage = (images === null || images === void 0 ? void 0 : (_images_ = images[0]) === null || _images_ === void 0 ? void 0 : _images_.image) || "/assets/images/thumbs/product-two-img1.png";
        setAddingId(product.id);
        const result = await addToCart(default_variant.id, 1);
        setAddingId(null);
        if (result.success) {
            var _product_category;
            refreshCart();
            var _default_variant_final_price1, _ref4;
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$metaPixel$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["trackAddToCart"])({
                product,
                variant: default_variant,
                contentName: name,
                value: (_ref4 = (_default_variant_final_price1 = default_variant === null || default_variant === void 0 ? void 0 : default_variant.final_price) !== null && _default_variant_final_price1 !== void 0 ? _default_variant_final_price1 : default_variant === null || default_variant === void 0 ? void 0 : default_variant.price) !== null && _ref4 !== void 0 ? _ref4 : 0,
                quantity: 1
            });
            var _default_variant_final_price2, _ref5;
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dataLayer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["pushAddToCart"])({
                id: product === null || product === void 0 ? void 0 : product.id,
                name,
                price: (_ref5 = (_default_variant_final_price2 = default_variant === null || default_variant === void 0 ? void 0 : default_variant.final_price) !== null && _default_variant_final_price2 !== void 0 ? _default_variant_final_price2 : default_variant === null || default_variant === void 0 ? void 0 : default_variant.price) !== null && _ref5 !== void 0 ? _ref5 : 0,
                quantity: 1,
                category: (product === null || product === void 0 ? void 0 : (_product_category = product.category) === null || _product_category === void 0 ? void 0 : _product_category.name) || ""
            });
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
                        style: {
                            color: "#FA6400",
                            textDecoration: "underline",
                            background: "none",
                            border: "none",
                            cursor: "pointer",
                            marginLeft: 8,
                            fontWeight: 500
                        },
                        onClick: ()=>router.push("/cart"),
                        children: "View Cart"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ProductTabSection.jsx",
                        lineNumber: 116,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ProductTabSection.jsx",
                lineNumber: 114,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0)), {
                duration: 4000
            });
        } else {
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].error(result.error || "Failed to add to cart");
        }
    };
    const variantPrice = Number(default_variant === null || default_variant === void 0 ? void 0 : default_variant.price);
    const variantFinalPrice = Number(default_variant === null || default_variant === void 0 ? void 0 : default_variant.final_price);
    // Price display logic
    const hasDiscount = default_variant && Number.isFinite(variantPrice) && Number.isFinite(variantFinalPrice) && variantFinalPrice < variantPrice;
    // Badge color logic
    const computedDiscountPercent = hasDiscount && variantPrice > 0 ? Math.round((variantPrice - variantFinalPrice) / variantPrice * 100) : 0;
    let badgeText = computedDiscountPercent > 0 ? "-".concat(computedDiscountPercent, "% Off") : badge || product.badgeText;
    let badgeClass = (badgeColors === null || badgeColors === void 0 ? void 0 : badgeColors[badgeText]) || (badgeColors === null || badgeColors === void 0 ? void 0 : badgeColors[badgeText === null || badgeText === void 0 ? void 0 : badgeText.toLowerCase()]) || (badgeColors === null || badgeColors === void 0 ? void 0 : badgeColors.Default) || "bg-main-600";
    var _default_variant_final_price;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "product-card h-100 p-16 border border-gray-100 hover-border-main-600 rounded-16 position-relative transition-2",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "product-card__thumb flex-center rounded-8 bg-gray-50 position-relative cursor-pointer overflow-hidden",
                onClick: handleProductClick,
                style: {
                    cursor: "pointer",
                    height: "200px"
                },
                children: [
                    badgeText && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "product-card__badge ".concat(computedDiscountPercent > 0 ? "product-card__discount-badge bg-danger-600" : badgeClass, " px-8 py-4 text-sm text-white position-absolute inset-inline-start-0 inset-block-start-0"),
                        children: badgeText
                    }, void 0, false, {
                        fileName: "[project]/src/components/ProductTabSection.jsx",
                        lineNumber: 175,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$OptimizedImage$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        src: imageUrl,
                        alt: name,
                        className: "product-card__image",
                        style: {
                            width: "100%",
                            height: "100%",
                            maxWidth: "100%",
                            maxHeight: "100%",
                            objectFit: "contain",
                            objectPosition: "center",
                            display: "block"
                        }
                    }, void 0, false, {
                        fileName: "[project]/src/components/ProductTabSection.jsx",
                        lineNumber: 183,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ProductTabSection.jsx",
                lineNumber: 169,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "product-card__content mt-16",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex-align gap-6",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-xs fw-medium text-gray-500",
                                children: rating
                            }, void 0, false, {
                                fileName: "[project]/src/components/ProductTabSection.jsx",
                                lineNumber: 200,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-15 fw-medium text-warning-600 d-flex",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                    className: "ph-fill ph-star"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ProductTabSection.jsx",
                                    lineNumber: 202,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0))
                            }, void 0, false, {
                                fileName: "[project]/src/components/ProductTabSection.jsx",
                                lineNumber: 201,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-xs fw-medium text-gray-500",
                                children: [
                                    "(",
                                    reviews,
                                    ")"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ProductTabSection.jsx",
                                lineNumber: 204,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ProductTabSection.jsx",
                        lineNumber: 199,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h6", {
                        className: "title text-lg fw-semibold mt-12 mb-8",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "link text-line-2 cursor-pointer",
                            onClick: handleProductClick,
                            children: name
                        }, void 0, false, {
                            fileName: "[project]/src/components/ProductTabSection.jsx",
                            lineNumber: 209,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0))
                    }, void 0, false, {
                        fileName: "[project]/src/components/ProductTabSection.jsx",
                        lineNumber: 208,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex-align gap-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-".concat(color, " text-md d-flex"),
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                    className: "ph-fill ph-storefront"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ProductTabSection.jsx",
                                    lineNumber: 218,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0))
                            }, void 0, false, {
                                fileName: "[project]/src/components/ProductTabSection.jsx",
                                lineNumber: 217,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-gray-500 text-xs",
                                children: [
                                    "By ",
                                    (store === null || store === void 0 ? void 0 : store.name) || "SobarBazarBD"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ProductTabSection.jsx",
                                lineNumber: 220,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ProductTabSection.jsx",
                        lineNumber: 216,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "product-card__price my-20",
                        children: [
                            hasDiscount && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-gray-400 text-md fw-semibold text-decoration-line-through me-2",
                                children: [
                                    "৳",
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$money$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatMoney"])(default_variant.price)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ProductTabSection.jsx",
                                lineNumber: 226,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-heading text-md fw-semibold ",
                                children: [
                                    "৳",
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$money$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatMoney"])((_default_variant_final_price = default_variant === null || default_variant === void 0 ? void 0 : default_variant.final_price) !== null && _default_variant_final_price !== void 0 ? _default_variant_final_price : default_variant === null || default_variant === void 0 ? void 0 : default_variant.price, "-"),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-gray-500 fw-normal",
                                        children: "/Qty"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ProductTabSection.jsx",
                                        lineNumber: 232,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    " "
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ProductTabSection.jsx",
                                lineNumber: 230,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ProductTabSection.jsx",
                        lineNumber: 224,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "product-card__cart btn bg-main-50 text-".concat(color, " hover-bg-").concat(color, " hover-text-white py-11 px-24 rounded-pill flex-align gap-8 mt-24 w-100 justify-content-center cursor-pointer"),
                        onClick: handleAddToCart,
                        style: {
                            pointerEvents: addingId === product.id ? "none" : "auto",
                            opacity: addingId === product.id ? 0.7 : 1
                        },
                        children: addingId === product.id ? "Adding..." : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                            children: [
                                "Add To Cart ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                    className: "ph ph-shopping-cart"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ProductTabSection.jsx",
                                    lineNumber: 247,
                                    columnNumber: 27
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true)
                    }, void 0, false, {
                        fileName: "[project]/src/components/ProductTabSection.jsx",
                        lineNumber: 235,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ProductTabSection.jsx",
                lineNumber: 198,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ProductTabSection.jsx",
        lineNumber: 168,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_s(ProductCard, "tTYqb3I5dxsjk8eM4QlFeiPkwLE=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$CartContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCart"]
    ];
});
_c = ProductCard;
const ProductTabSection = (param)=>{
    let { sectionTitle = "Trending Products", categories = [], data = [], exclusiveProducts = [], activeCatId, onTabChange, isLoading = false, color = "main-600", badgeColors = {
        "Best Seller": "bg-tertiary-600",
        "New": "bg-warning-600",
        "Sale": "bg-danger-600",
        "Sold": "bg-success-600",
        "Default": "bg-main-600"
    }, tabClassName = "common-tab nav-pills" } = param;
    _s1();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    // If controlled from outside (e.g. RecommendedOne), use external state; otherwise manage internally
    const [internalActive, setInternalActive] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("all");
    const activeCategory = activeCatId !== undefined ? activeCatId : internalActive;
    // Filtered products — when controlled externally, `data` is already filtered
    const filteredProducts = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "ProductTabSection.useMemo[filteredProducts]": ()=>{
            if (activeCatId !== undefined) return data; // parent controls filtering
            if (activeCategory === "all") return data;
            if (String(activeCategory).startsWith("exclusive-")) {
                return exclusiveProducts.length > 0 ? exclusiveProducts : data.filter({
                    "ProductTabSection.useMemo[filteredProducts]": (p)=>Boolean(p === null || p === void 0 ? void 0 : p.is_exclusive)
                }["ProductTabSection.useMemo[filteredProducts]"]);
            }
            return data.filter({
                "ProductTabSection.useMemo[filteredProducts]": (product)=>{
                    if (Array.isArray(product.categories)) return product.categories.some({
                        "ProductTabSection.useMemo[filteredProducts]": (c)=>c.id === activeCategory
                    }["ProductTabSection.useMemo[filteredProducts]"]);
                    if (product.category_id) return product.category_id === activeCategory;
                    if (Array.isArray(product.subcategories)) return product.subcategories.some({
                        "ProductTabSection.useMemo[filteredProducts]": (s)=>s.id === activeCategory
                    }["ProductTabSection.useMemo[filteredProducts]"]);
                    if (product.subcategory_id) return product.subcategory_id === activeCategory;
                    return false;
                }
            }["ProductTabSection.useMemo[filteredProducts]"]);
        }
    }["ProductTabSection.useMemo[filteredProducts]"], [
        data,
        activeCategory,
        activeCatId,
        exclusiveProducts
    ]);
    const handleTabClick = (categoryId)=>{
        if (onTabChange) {
            onTabChange(categoryId);
        } else {
            setInternalActive(categoryId);
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: "trending-productss pt-80",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "container container-lg",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "border border-gray-100 p-24 rounded-16",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "section-heading mb-24",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex-between flex-wrap gap-8",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h5", {
                                    className: "mb-0",
                                    children: sectionTitle
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ProductTabSection.jsx",
                                    lineNumber: 312,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                    className: "nav ".concat(tabClassName),
                                    id: "pills-tab",
                                    role: "tablist",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                            className: "nav-item",
                                            role: "presentation",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                className: "nav-link ".concat(activeCategory === "all" ? "active" : ""),
                                                onClick: ()=>handleTabClick("all"),
                                                type: "button",
                                                children: "All"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ProductTabSection.jsx",
                                                lineNumber: 315,
                                                columnNumber: 19
                                            }, ("TURBOPACK compile-time value", void 0))
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/ProductTabSection.jsx",
                                            lineNumber: 314,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        categories.map((cat)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                className: "nav-item",
                                                role: "presentation",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    className: "nav-link ".concat(activeCategory === cat.id ? "active" : ""),
                                                    onClick: ()=>handleTabClick(cat.id),
                                                    type: "button",
                                                    children: cat.name
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/ProductTabSection.jsx",
                                                    lineNumber: 325,
                                                    columnNumber: 21
                                                }, ("TURBOPACK compile-time value", void 0))
                                            }, cat.id, false, {
                                                fileName: "[project]/src/components/ProductTabSection.jsx",
                                                lineNumber: 324,
                                                columnNumber: 19
                                            }, ("TURBOPACK compile-time value", void 0)))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/ProductTabSection.jsx",
                                    lineNumber: 313,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/ProductTabSection.jsx",
                            lineNumber: 311,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0))
                    }, void 0, false, {
                        fileName: "[project]/src/components/ProductTabSection.jsx",
                        lineNumber: 310,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "row g-12",
                        children: isLoading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "text-center w-100 py-5 text-gray-500",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                    className: "ph ph-spinner"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ProductTabSection.jsx",
                                    lineNumber: 342,
                                    columnNumber: 17
                                }, ("TURBOPACK compile-time value", void 0)),
                                " Loading products..."
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/ProductTabSection.jsx",
                            lineNumber: 341,
                            columnNumber: 15
                        }, ("TURBOPACK compile-time value", void 0)) : filteredProducts.length > 0 ? filteredProducts.map((product)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "col-xxl-2 col-lg-3 col-sm-4 col-6",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ProductCard, {
                                    product: product,
                                    color: color,
                                    badgeColors: badgeColors
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ProductTabSection.jsx",
                                    lineNumber: 347,
                                    columnNumber: 19
                                }, ("TURBOPACK compile-time value", void 0))
                            }, product.id, false, {
                                fileName: "[project]/src/components/ProductTabSection.jsx",
                                lineNumber: 346,
                                columnNumber: 17
                            }, ("TURBOPACK compile-time value", void 0))) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "text-center w-100 py-5 text-gray-500",
                            children: "No products available in this category."
                        }, void 0, false, {
                            fileName: "[project]/src/components/ProductTabSection.jsx",
                            lineNumber: 351,
                            columnNumber: 15
                        }, ("TURBOPACK compile-time value", void 0))
                    }, void 0, false, {
                        fileName: "[project]/src/components/ProductTabSection.jsx",
                        lineNumber: 339,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ProductTabSection.jsx",
                lineNumber: 309,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0))
        }, void 0, false, {
            fileName: "[project]/src/components/ProductTabSection.jsx",
            lineNumber: 308,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/src/components/ProductTabSection.jsx",
        lineNumber: 307,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_s1(ProductTabSection, "L8CSGMj8+exYrpjO3cVhpg/HVk8=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"]
    ];
});
_c1 = ProductTabSection;
const __TURBOPACK__default__export__ = ProductTabSection;
var _c, _c1;
__turbopack_context__.k.register(_c, "ProductCard");
__turbopack_context__.k.register(_c1, "ProductTabSection");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/ProductCompare.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$product$2d$url$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/product-url.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$money$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/money.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
const ProductCompare = (param)=>{
    let { currentProduct, relatedProducts } = param;
    _s();
    const maxCompare = 3;
    const [selected, setSelected] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        "ProductCompare.useState": ()=>(relatedProducts || []).slice(0, 2).map({
                "ProductCompare.useState": (p)=>p.id
            }["ProductCompare.useState"])
    }["ProductCompare.useState"]);
    if (!relatedProducts || relatedProducts.length === 0) return null;
    const toggleProduct = (id)=>{
        setSelected((prev)=>prev.includes(id) ? prev.filter((pid)=>pid !== id) : prev.length < maxCompare ? [
                ...prev,
                id
            ] : prev);
    };
    const compareList = relatedProducts.filter((p)=>selected.includes(p.id));
    // Get variant data — main product uses variants array, related products use default_variant
    const getVariant = (product)=>{
        var _product_variants;
        if (product === null || product === void 0 ? void 0 : product.default_variant) return product.default_variant;
        if (product === null || product === void 0 ? void 0 : (_product_variants = product.variants) === null || _product_variants === void 0 ? void 0 : _product_variants.length) {
            return product.variants.find((v)=>v.is_default) || product.variants[0];
        }
        return null;
    };
    const getPrice = (product)=>{
        const v = getVariant(product);
        var _v_final_price, _ref, _ref1;
        return (_ref1 = (_ref = (_v_final_price = v === null || v === void 0 ? void 0 : v.final_price) !== null && _v_final_price !== void 0 ? _v_final_price : v === null || v === void 0 ? void 0 : v.price) !== null && _ref !== void 0 ? _ref : product === null || product === void 0 ? void 0 : product.price) !== null && _ref1 !== void 0 ? _ref1 : "—";
    };
    const getOriginalPrice = (product)=>{
        const v = getVariant(product);
        var _v_price, _ref;
        return (_ref = (_v_price = v === null || v === void 0 ? void 0 : v.price) !== null && _v_price !== void 0 ? _v_price : product === null || product === void 0 ? void 0 : product.original_price) !== null && _ref !== void 0 ? _ref : null;
    };
    const getStock = (product)=>{
        const v = getVariant(product);
        var _v_available_stock, _ref;
        return (_ref = (_v_available_stock = v === null || v === void 0 ? void 0 : v.available_stock) !== null && _v_available_stock !== void 0 ? _v_available_stock : v === null || v === void 0 ? void 0 : v.stock) !== null && _ref !== void 0 ? _ref : "—";
    };
    const getImage = (product)=>{
        var _product_images, _product_images_;
        if (product === null || product === void 0 ? void 0 : (_product_images = product.images) === null || _product_images === void 0 ? void 0 : _product_images.length) return ((_product_images_ = product.images[0]) === null || _product_images_ === void 0 ? void 0 : _product_images_.image) || product.images[0];
        return (product === null || product === void 0 ? void 0 : product.image) || "/assets/images/thumbs/product-details-two-thumb1.png";
    };
    const renderStars = (rating)=>{
        const r = Math.round(rating || 0);
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex-align gap-4",
            children: [
                [
                    1,
                    2,
                    3,
                    4,
                    5
                ].map((i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-sm d-flex ".concat(i <= r ? "text-warning-600" : "text-gray-300"),
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                            className: "ph-fill ph-star"
                        }, void 0, false, {
                            fileName: "[project]/src/components/ProductCompare.jsx",
                            lineNumber: 68,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0))
                    }, i, false, {
                        fileName: "[project]/src/components/ProductCompare.jsx",
                        lineNumber: 62,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0))),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "text-xs text-gray-500 ms-4",
                    children: [
                        "(",
                        rating ? Number(rating).toFixed(1) : "0.0",
                        ")"
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/ProductCompare.jsx",
                    lineNumber: 71,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0))
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/ProductCompare.jsx",
            lineNumber: 60,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0));
    };
    // All products to display in compare table
    const allProducts = [
        {
            ...currentProduct,
            _isCurrent: true
        },
        ...compareList
    ];
    const rows = [
        {
            label: "Image",
            render: (p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex-center",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                        src: getImage(p),
                        alt: p.name,
                        className: "rounded-8 object-fit-cover",
                        style: {
                            width: "100px",
                            height: "100px"
                        }
                    }, void 0, false, {
                        fileName: "[project]/src/components/ProductCompare.jsx",
                        lineNumber: 89,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0))
                }, void 0, false, {
                    fileName: "[project]/src/components/ProductCompare.jsx",
                    lineNumber: 88,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0))
        },
        {
            label: "Product",
            render: (p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h6", {
                            className: "text-sm mb-4 text-line-2",
                            children: p.name
                        }, void 0, false, {
                            fileName: "[project]/src/components/ProductCompare.jsx",
                            lineNumber: 102,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0)),
                        p.brand && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "text-xs text-gray-500",
                            children: [
                                "Brand: ",
                                p.brand
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/ProductCompare.jsx",
                            lineNumber: 104,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/ProductCompare.jsx",
                    lineNumber: 101,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0))
        },
        {
            label: "Price",
            render: (p)=>{
                const price = getPrice(p);
                const original = getOriginalPrice(p);
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "text-lg fw-bold text-main-600",
                            children: [
                                "৳",
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$money$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatMoney"])(price, "—")
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/ProductCompare.jsx",
                            lineNumber: 116,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0)),
                        original && Number(original) > Number(price) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "text-sm text-gray-400 text-decoration-line-through ms-8",
                            children: [
                                "৳",
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$money$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatMoney"])(original)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/ProductCompare.jsx",
                            lineNumber: 118,
                            columnNumber: 15
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/ProductCompare.jsx",
                    lineNumber: 115,
                    columnNumber: 11
                }, ("TURBOPACK compile-time value", void 0));
            }
        },
        {
            label: "Rating",
            render: (p)=>renderStars(p.rating)
        },
        {
            label: "Reviews",
            render: (p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "text-sm text-gray-700",
                    children: [
                        p.review_count || 0,
                        " reviews"
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/ProductCompare.jsx",
                    lineNumber: 133,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0))
        },
        {
            label: "Availability",
            render: (p)=>{
                const stock = getStock(p);
                const inStock = stock !== "—" && Number(stock) > 0;
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "text-sm fw-medium ".concat(inStock ? "text-success-600" : "text-danger-600"),
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                            className: "ph-fill ".concat(inStock ? "ph-check-circle" : "ph-x-circle", " me-4")
                        }, void 0, false, {
                            fileName: "[project]/src/components/ProductCompare.jsx",
                            lineNumber: 149,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0)),
                        inStock ? "In Stock (".concat(stock, ")") : "Out of Stock"
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/ProductCompare.jsx",
                    lineNumber: 144,
                    columnNumber: 11
                }, ("TURBOPACK compile-time value", void 0));
            }
        },
        {
            label: "Seller",
            render: (p)=>{
                var _p_store;
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "text-sm text-gray-700",
                    children: ((_p_store = p.store) === null || _p_store === void 0 ? void 0 : _p_store.name) || "SobarBazarBD"
                }, void 0, false, {
                    fileName: "[project]/src/components/ProductCompare.jsx",
                    lineNumber: 162,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0));
            }
        },
        {
            label: "Action",
            render: (p)=>p._isCurrent ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "badge bg-main-50 text-main-600 rounded-pill px-16 py-8 text-sm fw-medium",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                            className: "ph-fill ph-eye me-4"
                        }, void 0, false, {
                            fileName: "[project]/src/components/ProductCompare.jsx",
                            lineNumber: 172,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0)),
                        "Currently Viewing"
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/ProductCompare.jsx",
                    lineNumber: 171,
                    columnNumber: 11
                }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    href: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$product$2d$url$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getProductUrl"])(p),
                    className: "btn btn-main rounded-pill py-8 px-24 text-sm fw-medium",
                    children: [
                        "View Product",
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                            className: "ph ph-arrow-right ms-4"
                        }, void 0, false, {
                            fileName: "[project]/src/components/ProductCompare.jsx",
                            lineNumber: 181,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/ProductCompare.jsx",
                    lineNumber: 176,
                    columnNumber: 11
                }, ("TURBOPACK compile-time value", void 0))
        }
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "pt-12",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "border rounded-24 overflow-hidden",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "px-32 py-24 border-bottom border-gray-100 flex-between flex-wrap gap-16",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex-align gap-12",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "w-44 h-44 bg-main-50 text-main-600 rounded-circle flex-center text-xl",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                        className: "ph-fill ph-scales"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ProductCompare.jsx",
                                        lineNumber: 194,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0))
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ProductCompare.jsx",
                                    lineNumber: 193,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h6", {
                                            className: "mb-0",
                                            children: "Compare Products"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/ProductCompare.jsx",
                                            lineNumber: 197,
                                            columnNumber: 15
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-sm text-gray-500",
                                            children: [
                                                "Select up to ",
                                                maxCompare,
                                                " related products to compare"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/ProductCompare.jsx",
                                            lineNumber: 198,
                                            columnNumber: 15
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/ProductCompare.jsx",
                                    lineNumber: 196,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/ProductCompare.jsx",
                            lineNumber: 192,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0)),
                        selected.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: ()=>setSelected([]),
                            className: "text-sm text-gray-500 hover-text-danger-600 border-0 bg-transparent d-flex align-items-center gap-4",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                    className: "ph ph-x"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ProductCompare.jsx",
                                    lineNumber: 208,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0)),
                                "Clear selection"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/ProductCompare.jsx",
                            lineNumber: 204,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/ProductCompare.jsx",
                    lineNumber: 191,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "px-32 py-16 bg-gray-50 border-bottom border-gray-100",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex-align gap-8 flex-wrap",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-sm text-gray-600 fw-medium me-4",
                                children: "Compare with:"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ProductCompare.jsx",
                                lineNumber: 217,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0)),
                            relatedProducts.map((rp)=>{
                                const isActive = selected.includes(rp.id);
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: ()=>toggleProduct(rp.id),
                                    className: "border rounded-pill px-16 py-6 text-xs fw-medium d-inline-flex align-items-center gap-6 transition-1 ".concat(isActive ? "border-main-600 bg-main-50 text-main-600" : "border-gray-200 bg-white text-gray-600 hover-border-main-400"),
                                    style: {
                                        cursor: "pointer"
                                    },
                                    disabled: !isActive && selected.length >= maxCompare,
                                    children: [
                                        isActive ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                            className: "ph-fill ph-check-circle"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/ProductCompare.jsx",
                                            lineNumber: 235,
                                            columnNumber: 21
                                        }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                            className: "ph ph-plus-circle"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/ProductCompare.jsx",
                                            lineNumber: 237,
                                            columnNumber: 21
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-line-1",
                                            style: {
                                                maxWidth: "140px"
                                            },
                                            children: rp.name
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/ProductCompare.jsx",
                                            lineNumber: 239,
                                            columnNumber: 19
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, rp.id, true, {
                                    fileName: "[project]/src/components/ProductCompare.jsx",
                                    lineNumber: 223,
                                    columnNumber: 17
                                }, ("TURBOPACK compile-time value", void 0));
                            })
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ProductCompare.jsx",
                        lineNumber: 216,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0))
                }, void 0, false, {
                    fileName: "[project]/src/components/ProductCompare.jsx",
                    lineNumber: 215,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0)),
                compareList.length > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    style: {
                        overflowX: "auto"
                    },
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("table", {
                        className: "w-100",
                        style: {
                            minWidth: "600px",
                            borderCollapse: "collapse"
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("thead", {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                            className: "text-sm fw-semibold text-gray-500 text-start px-24 py-16 bg-gray-50 border-bottom border-gray-100",
                                            style: {
                                                width: "130px",
                                                minWidth: "130px"
                                            },
                                            children: "Feature"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/ProductCompare.jsx",
                                            lineNumber: 257,
                                            columnNumber: 19
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        allProducts.map((p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                className: "text-center px-16 py-16 border-bottom border-gray-100 ".concat(p._isCurrent ? "bg-main-50" : "bg-white"),
                                                style: {
                                                    minWidth: "180px"
                                                },
                                                children: p._isCurrent && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "badge bg-main-600 text-white rounded-pill px-12 py-4 text-xs mb-8 d-inline-block",
                                                    children: "This Product"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/ProductCompare.jsx",
                                                    lineNumber: 272,
                                                    columnNumber: 25
                                                }, ("TURBOPACK compile-time value", void 0))
                                            }, p.id, false, {
                                                fileName: "[project]/src/components/ProductCompare.jsx",
                                                lineNumber: 264,
                                                columnNumber: 21
                                            }, ("TURBOPACK compile-time value", void 0)))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/ProductCompare.jsx",
                                    lineNumber: 256,
                                    columnNumber: 17
                                }, ("TURBOPACK compile-time value", void 0))
                            }, void 0, false, {
                                fileName: "[project]/src/components/ProductCompare.jsx",
                                lineNumber: 255,
                                columnNumber: 15
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tbody", {
                                children: rows.map((row, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                        className: idx % 2 === 0 ? "bg-white" : "bg-gray-50",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                className: "text-sm fw-semibold text-gray-700 px-24 py-16 border-bottom border-gray-100",
                                                children: row.label
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ProductCompare.jsx",
                                                lineNumber: 286,
                                                columnNumber: 21
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            allProducts.map((p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                    className: "text-center px-16 py-16 border-bottom border-gray-100 ".concat(p._isCurrent ? "bg-main-50 bg-opacity-50" : ""),
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex-center",
                                                        children: row.render(p)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ProductCompare.jsx",
                                                        lineNumber: 296,
                                                        columnNumber: 25
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                }, p.id, false, {
                                                    fileName: "[project]/src/components/ProductCompare.jsx",
                                                    lineNumber: 290,
                                                    columnNumber: 23
                                                }, ("TURBOPACK compile-time value", void 0)))
                                        ]
                                    }, row.label, true, {
                                        fileName: "[project]/src/components/ProductCompare.jsx",
                                        lineNumber: 282,
                                        columnNumber: 19
                                    }, ("TURBOPACK compile-time value", void 0)))
                            }, void 0, false, {
                                fileName: "[project]/src/components/ProductCompare.jsx",
                                lineNumber: 280,
                                columnNumber: 15
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ProductCompare.jsx",
                        lineNumber: 251,
                        columnNumber: 13
                    }, ("TURBOPACK compile-time value", void 0))
                }, void 0, false, {
                    fileName: "[project]/src/components/ProductCompare.jsx",
                    lineNumber: 250,
                    columnNumber: 11
                }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "px-32 py-48 text-center",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "text-gray-400 text-5xl d-block mb-16",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                className: "ph ph-scales"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ProductCompare.jsx",
                                lineNumber: 307,
                                columnNumber: 15
                            }, ("TURBOPACK compile-time value", void 0))
                        }, void 0, false, {
                            fileName: "[project]/src/components/ProductCompare.jsx",
                            lineNumber: 306,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h6", {
                            className: "text-gray-500 mb-8",
                            children: "No products selected"
                        }, void 0, false, {
                            fileName: "[project]/src/components/ProductCompare.jsx",
                            lineNumber: 309,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-sm text-gray-400",
                            children: "Select related products above to start comparing"
                        }, void 0, false, {
                            fileName: "[project]/src/components/ProductCompare.jsx",
                            lineNumber: 310,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/ProductCompare.jsx",
                    lineNumber: 305,
                    columnNumber: 11
                }, ("TURBOPACK compile-time value", void 0))
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/ProductCompare.jsx",
            lineNumber: 189,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/src/components/ProductCompare.jsx",
        lineNumber: 188,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_s(ProductCompare, "kT/XOHV7mfv1uHO3iCPC+PLmL68=");
_c = ProductCompare;
const __TURBOPACK__default__export__ = ProductCompare;
var _c;
__turbopack_context__.k.register(_c, "ProductCompare");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/ProductDetailsTwo.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/styled-jsx/style.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ProductTabSection$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ProductTabSection.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$shared$2f$lib$2f$app$2d$dynamic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/shared/lib/app-dynamic.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$CartContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/CartContext.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$AuthContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/AuthContext.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-hot-toast/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ProductCompare$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ProductCompare.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$metaPixel$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/metaPixel.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dataLayer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/dataLayer.js [app-client] (ecmascript)");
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
;
;
;
;
;
;
const API_BASE_URL = ("TURBOPACK compile-time value", "https://api.hetdcl.com") || "http://localhost:8000";
// WhatsApp / Call number used in the buy-bar
const WA_NUMBER = "8801348080750";
const CALL_NUMBER = "01348080750";
const ProductDetailsTwo = (param)=>{
    let { product, discountText } = param;
    var _this = ("TURBOPACK compile-time value", void 0);
    var _product_images, _product_variants_find, _product_variants, _product_variants_, _product_variants1, _product_variants2, _product_category, _product_category1, _product_variants3, _product_store, _product_store1, _product_related_products;
    _s();
    const [isHydrated, setIsHydrated] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    // ---------- variant + image state ----------
    const productImages = (product === null || product === void 0 ? void 0 : (_product_images = product.images) === null || _product_images === void 0 ? void 0 : _product_images.length) ? product.images.map((img)=>img.image) : [
        "/assets/images/thumbs/product-details-two-thumb1.png"
    ];
    const [selectedVariantId, setSelectedVariantId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])((product === null || product === void 0 ? void 0 : (_product_variants = product.variants) === null || _product_variants === void 0 ? void 0 : (_product_variants_find = _product_variants.find({
        "ProductDetailsTwo.useState": (v)=>v.is_default
    }["ProductDetailsTwo.useState"])) === null || _product_variants_find === void 0 ? void 0 : _product_variants_find.id) || (product === null || product === void 0 ? void 0 : (_product_variants1 = product.variants) === null || _product_variants1 === void 0 ? void 0 : (_product_variants_ = _product_variants1[0]) === null || _product_variants_ === void 0 ? void 0 : _product_variants_.id));
    const selectedVariant = product === null || product === void 0 ? void 0 : (_product_variants2 = product.variants) === null || _product_variants2 === void 0 ? void 0 : _product_variants2.find((v)=>v.id === selectedVariantId);
    const [mainImage, setMainImage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])((selectedVariant === null || selectedVariant === void 0 ? void 0 : selectedVariant.image) || productImages[0]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ProductDetailsTwo.useEffect": ()=>{
            if (selectedVariant === null || selectedVariant === void 0 ? void 0 : selectedVariant.image) {
                setMainImage(selectedVariant.image);
            }
        }
    }["ProductDetailsTwo.useEffect"], [
        selectedVariantId,
        selectedVariant
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ProductDetailsTwo.useEffect": ()=>{
            // Wait for two paint frames so component-scoped styles are available before
            // replacing the reload skeleton with the interactive product view.
            let secondFrame;
            const firstFrame = requestAnimationFrame({
                "ProductDetailsTwo.useEffect.firstFrame": ()=>{
                    secondFrame = requestAnimationFrame({
                        "ProductDetailsTwo.useEffect.firstFrame": ()=>setIsHydrated(true)
                    }["ProductDetailsTwo.useEffect.firstFrame"]);
                }
            }["ProductDetailsTwo.useEffect.firstFrame"]);
            return ({
                "ProductDetailsTwo.useEffect": ()=>{
                    cancelAnimationFrame(firstFrame);
                    if (secondFrame) cancelAnimationFrame(secondFrame);
                }
            })["ProductDetailsTwo.useEffect"];
        }
    }["ProductDetailsTwo.useEffect"], []);
    // Inject Bengali + display fonts once
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ProductDetailsTwo.useEffect": ()=>{
            if (typeof document === "undefined") return;
            if (!document.getElementById("pdv2-fonts")) {
                const link = document.createElement("link");
                link.id = "pdv2-fonts";
                link.rel = "stylesheet";
                link.href = "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400..800&family=Hind+Siliguri:wght@400;500;600;700&display=swap";
                document.head.appendChild(link);
            }
        }
    }["ProductDetailsTwo.useEffect"], []);
    // ---------- Pixel/GA tracking ----------
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ProductDetailsTwo.useEffect": ()=>{
            var _product_category;
            if (!(product === null || product === void 0 ? void 0 : product.id)) return;
            const price = (selectedVariant === null || selectedVariant === void 0 ? void 0 : selectedVariant.final_price) || (selectedVariant === null || selectedVariant === void 0 ? void 0 : selectedVariant.price) || 0;
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$metaPixel$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["trackViewContent"])({
                product,
                variant: selectedVariant,
                contentName: product.name,
                value: price
            });
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dataLayer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["pushViewItem"])({
                id: product.id,
                name: product.name,
                price,
                category: (product === null || product === void 0 ? void 0 : (_product_category = product.category) === null || _product_category === void 0 ? void 0 : _product_category.name) || (product === null || product === void 0 ? void 0 : product.short_description) || ""
            });
        }
    }["ProductDetailsTwo.useEffect"], [
        product === null || product === void 0 ? void 0 : product.id
    ]); // eslint-disable-line react-hooks/exhaustive-deps
    // Parse attributes if present
    let attributes = {};
    if (selectedVariant === null || selectedVariant === void 0 ? void 0 : selectedVariant.attributes) {
        try {
            attributes = JSON.parse(selectedVariant.attributes.replace(/'/g, '"'));
        } catch (e) {
            attributes = {};
        }
    }
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const { addToCart, loading: cartLoading } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$CartContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCart"])();
    const { user } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$AuthContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAuth"])();
    const [quantity, setQuantity] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(1);
    const [addingToCart, setAddingToCart] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [buyingNow, setBuyingNow] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [activeTab, setActiveTab] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("description");
    // ---------- Reviews ----------
    const [reviews, setReviews] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [reviewsLoading, setReviewsLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [reviewStats, setReviewStats] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        average: 0,
        total: 0,
        distribution: {
            5: 0,
            4: 0,
            3: 0,
            2: 0,
            1: 0
        }
    });
    const [reviewForm, setReviewForm] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        rating: 5,
        comment: ""
    });
    const [submittingReview, setSubmittingReview] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ProductDetailsTwo.useEffect": ()=>{
            const fetchReviews = {
                "ProductDetailsTwo.useEffect.fetchReviews": async ()=>{
                    if (!(product === null || product === void 0 ? void 0 : product.id)) return;
                    try {
                        const res = await fetch("".concat(API_BASE_URL, "/api/v1.0/customers/products/").concat(product.id, "/reviews/"));
                        if (res.ok) {
                            const data = await res.json();
                            const reviewsList = Array.isArray(data) ? data : data.data || [];
                            setReviews(reviewsList);
                            if (reviewsList.length > 0) {
                                const distribution = {
                                    5: 0,
                                    4: 0,
                                    3: 0,
                                    2: 0,
                                    1: 0
                                };
                                let totalRating = 0;
                                reviewsList.forEach({
                                    "ProductDetailsTwo.useEffect.fetchReviews": (r)=>{
                                        distribution[r.rating] = (distribution[r.rating] || 0) + 1;
                                        totalRating += r.rating;
                                    }
                                }["ProductDetailsTwo.useEffect.fetchReviews"]);
                                setReviewStats({
                                    average: (totalRating / reviewsList.length).toFixed(1),
                                    total: reviewsList.length,
                                    distribution
                                });
                            }
                        }
                    } catch (err) {
                        console.error("Error fetching reviews:", err);
                    } finally{
                        setReviewsLoading(false);
                    }
                }
            }["ProductDetailsTwo.useEffect.fetchReviews"];
            fetchReviews();
        }
    }["ProductDetailsTwo.useEffect"], [
        product === null || product === void 0 ? void 0 : product.id
    ]);
    const handleSubmitReview = async (e)=>{
        e.preventDefault();
        if (!user) {
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].error("Please login to write a review");
            return;
        }
        if (!reviewForm.comment.trim()) {
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].error("Please write a review comment");
            return;
        }
        setSubmittingReview(true);
        try {
            const token = localStorage.getItem("access_token");
            const res = await fetch("".concat(API_BASE_URL, "/api/v1.0/customers/products/").concat(product.id, "/reviews/"), {
                method: "POST",
                headers: {
                    Authorization: "JWT ".concat(token),
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    rating: reviewForm.rating,
                    comment: reviewForm.comment,
                    orderitem_id: 0
                })
            });
            if (res.ok) {
                const newReview = await res.json();
                setReviews((prev)=>[
                        newReview,
                        ...prev
                    ]);
                setReviewForm({
                    rating: 5,
                    comment: ""
                });
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].success("Review submitted successfully!");
            } else {
                var _errorData_non_field_errors;
                const errorData = await res.json();
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].error((errorData === null || errorData === void 0 ? void 0 : errorData.detail) || (errorData === null || errorData === void 0 ? void 0 : (_errorData_non_field_errors = errorData.non_field_errors) === null || _errorData_non_field_errors === void 0 ? void 0 : _errorData_non_field_errors[0]) || "You can only review products you have purchased and received");
            }
        } catch (err) {
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].error("Failed to submit review");
        } finally{
            setSubmittingReview(false);
        }
    };
    // ---------- Star helper ----------
    const renderStars = function(rating) {
        let sizePx = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 16;
        const r = Number(rating) || 0;
        return Array(5).fill(0).map((_, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                style: {
                    color: i < Math.round(r) ? "#F59E0B" : "#E5D9C5",
                    fontSize: "".concat(sizePx, "px"),
                    display: "inline-flex"
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                    className: "ph-fill ph-star"
                }, void 0, false, {
                    fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                    lineNumber: 218,
                    columnNumber: 11
                }, _this)
            }, i, false, {
                fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                lineNumber: 210,
                columnNumber: 9
            }, _this));
    };
    const formatDate = (dateStr)=>{
        if (!dateStr) return "";
        const date = new Date(dateStr);
        const now = new Date();
        const diffDays = Math.floor((now - date) / (1000 * 60 * 60 * 24));
        if (diffDays === 0) return "Today";
        if (diffDays === 1) return "Yesterday";
        if (diffDays < 7) return "".concat(diffDays, " days ago");
        return date.toLocaleDateString();
    };
    // ---------- Cart / Buy handlers ----------
    const handleAddToCart = async (e)=>{
        var _product_images_, _product_images;
        if (!selectedVariant) {
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].error("Please select a variant");
            return;
        }
        if (quantity > selectedVariant.available_stock) {
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].error("Only ".concat(selectedVariant.available_stock, " items available in stock"));
            return;
        }
        let flyStartX = window.innerWidth - 40;
        let flyStartY = window.innerHeight / 2;
        if (e === null || e === void 0 ? void 0 : e.currentTarget) {
            const btnRect = e.currentTarget.getBoundingClientRect();
            flyStartX = btnRect.left + btnRect.width / 2;
            flyStartY = btnRect.top;
        }
        const flyImage = (product === null || product === void 0 ? void 0 : (_product_images = product.images) === null || _product_images === void 0 ? void 0 : (_product_images_ = _product_images[0]) === null || _product_images_ === void 0 ? void 0 : _product_images_.image) || "/assets/images/thumbs/product-two-img1.png";
        setAddingToCart(true);
        const result = await addToCart(selectedVariant.id, quantity);
        setAddingToCart(false);
        if (result.success) {
            var _product_category;
            const unitPrice = (selectedVariant === null || selectedVariant === void 0 ? void 0 : selectedVariant.final_price) || (selectedVariant === null || selectedVariant === void 0 ? void 0 : selectedVariant.price) || 0;
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$metaPixel$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["trackAddToCart"])({
                product,
                variant: selectedVariant,
                contentName: product.name,
                value: unitPrice * quantity,
                quantity
            });
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dataLayer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["pushAddToCart"])({
                id: product.id,
                name: product.name,
                price: unitPrice,
                quantity,
                category: (product === null || product === void 0 ? void 0 : (_product_category = product.category) === null || _product_category === void 0 ? void 0 : _product_category.name) || (product === null || product === void 0 ? void 0 : product.short_description) || ""
            });
            window.dispatchEvent(new CustomEvent("flyToCart", {
                detail: {
                    imageUrl: flyImage,
                    startX: flyStartX,
                    startY: flyStartY
                }
            }));
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].success("Item added to cart successfully!");
            setQuantity(1);
        } else {
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].error(result.error || "Failed to add item to cart");
        }
    };
    const handleBuyNow = async ()=>{
        if (!selectedVariant) {
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].error("Please select a variant");
            return;
        }
        if (quantity > selectedVariant.available_stock) {
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].error("Only ".concat(selectedVariant.available_stock, " items available in stock"));
            return;
        }
        setBuyingNow(true);
        const result = await addToCart(selectedVariant.id, quantity);
        if (result.success) {
            var _product_category;
            const unitPrice = (selectedVariant === null || selectedVariant === void 0 ? void 0 : selectedVariant.final_price) || (selectedVariant === null || selectedVariant === void 0 ? void 0 : selectedVariant.price) || 0;
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$metaPixel$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["trackAddToCart"])({
                product,
                variant: selectedVariant,
                contentName: product.name,
                value: unitPrice * quantity,
                quantity
            });
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dataLayer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["pushAddToCart"])({
                id: product.id,
                name: product.name,
                price: unitPrice,
                quantity,
                category: (product === null || product === void 0 ? void 0 : (_product_category = product.category) === null || _product_category === void 0 ? void 0 : _product_category.name) || (product === null || product === void 0 ? void 0 : product.short_description) || ""
            });
            router.push("/checkout");
        } else {
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].error(result.error || "Failed to add item to cart");
            setBuyingNow(false);
        }
    };
    const incrementQuantity = ()=>{
        if (selectedVariant && quantity < selectedVariant.available_stock) {
            setQuantity(quantity + 1);
        }
    };
    const decrementQuantity = ()=>{
        if (quantity > 1) setQuantity(quantity - 1);
    };
    var _selectedVariant_final_price, _ref;
    // ---------- Derived display values ----------
    const finalPrice = (_ref = (_selectedVariant_final_price = selectedVariant === null || selectedVariant === void 0 ? void 0 : selectedVariant.final_price) !== null && _selectedVariant_final_price !== void 0 ? _selectedVariant_final_price : selectedVariant === null || selectedVariant === void 0 ? void 0 : selectedVariant.price) !== null && _ref !== void 0 ? _ref : 0;
    var _selectedVariant_price;
    const regularPrice = (_selectedVariant_price = selectedVariant === null || selectedVariant === void 0 ? void 0 : selectedVariant.price) !== null && _selectedVariant_price !== void 0 ? _selectedVariant_price : 0;
    const hasDiscount = regularPrice && finalPrice && Number(regularPrice) > Number(finalPrice);
    const saveAmount = hasDiscount ? Number(regularPrice) - Number(finalPrice) : 0;
    const discountPct = hasDiscount ? Math.round(saveAmount / Number(regularPrice) * 100) : 0;
    var _selectedVariant_available_stock;
    const stockLeft = (_selectedVariant_available_stock = selectedVariant === null || selectedVariant === void 0 ? void 0 : selectedVariant.available_stock) !== null && _selectedVariant_available_stock !== void 0 ? _selectedVariant_available_stock : 0;
    const lowStock = stockLeft > 0 && stockLeft <= 50;
    var _product_sold_count, _ref1, _ref2;
    const soldCount = (_ref2 = (_ref1 = (_product_sold_count = product === null || product === void 0 ? void 0 : product.sold_count) !== null && _product_sold_count !== void 0 ? _product_sold_count : product === null || product === void 0 ? void 0 : product.total_orders) !== null && _ref1 !== void 0 ? _ref1 : product === null || product === void 0 ? void 0 : product.orders_count) !== null && _ref2 !== void 0 ? _ref2 : null;
    const categoryName = (product === null || product === void 0 ? void 0 : (_product_category = product.category) === null || _product_category === void 0 ? void 0 : _product_category.name) || (product === null || product === void 0 ? void 0 : product.category_name) || "Product";
    const waUrl = "https://wa.me/".concat(WA_NUMBER, "?text=").concat(encodeURIComponent("Hello, I'd like to know more about \"".concat((product === null || product === void 0 ? void 0 : product.name) || "", '".')));
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        "aria-busy": !isHydrated,
        className: "jsx-9e5c530e7b964156" + " " + "pdv2 ".concat(isHydrated ? "" : "pdv2--loading"),
        children: [
            !isHydrated && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "aria-hidden": "true",
                className: "jsx-9e5c530e7b964156" + " " + "pdv2-skeleton",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "jsx-9e5c530e7b964156" + " " + "pdv2-skeleton__image shimmer"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                        lineNumber: 366,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "jsx-9e5c530e7b964156" + " " + "pdv2-skeleton__info",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "jsx-9e5c530e7b964156" + " " + "pdv2-skeleton__line pdv2-skeleton__line--eyebrow shimmer"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                lineNumber: 368,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "jsx-9e5c530e7b964156" + " " + "pdv2-skeleton__line pdv2-skeleton__line--title shimmer"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                lineNumber: 369,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "jsx-9e5c530e7b964156" + " " + "pdv2-skeleton__line pdv2-skeleton__line--title-short shimmer"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                lineNumber: 370,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "jsx-9e5c530e7b964156" + " " + "pdv2-skeleton__line pdv2-skeleton__line--body shimmer"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                lineNumber: 371,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "jsx-9e5c530e7b964156" + " " + "pdv2-skeleton__line pdv2-skeleton__line--price shimmer"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                lineNumber: 372,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "jsx-9e5c530e7b964156" + " " + "pdv2-skeleton__button shimmer"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                lineNumber: 373,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                        lineNumber: 367,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                lineNumber: 365,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "jsx-9e5c530e7b964156" + " " + "pdv2-wrap",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "jsx-9e5c530e7b964156" + " " + "pdv2-crumb",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                href: "/",
                                children: "Home"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                lineNumber: 380,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0)),
                            " ›",
                            " ",
                            (product === null || product === void 0 ? void 0 : (_product_category1 = product.category) === null || _product_category1 === void 0 ? void 0 : _product_category1.slug) ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                href: "/category/".concat(product.category.slug),
                                children: categoryName
                            }, void 0, false, {
                                fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                lineNumber: 382,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "jsx-9e5c530e7b964156",
                                children: categoryName
                            }, void 0, false, {
                                fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                lineNumber: 386,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0)),
                            " ",
                            "› ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                className: "jsx-9e5c530e7b964156",
                                children: product === null || product === void 0 ? void 0 : product.name
                            }, void 0, false, {
                                fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                lineNumber: 388,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                        lineNumber: 379,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "jsx-9e5c530e7b964156" + " " + "pdv2-grid",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "jsx-9e5c530e7b964156" + " " + "pdv2-gallery",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "jsx-9e5c530e7b964156" + " " + "pdv2-mainimg",
                                        children: [
                                            hasDiscount && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "jsx-9e5c530e7b964156" + " " + "pdv2-badge-off",
                                                children: [
                                                    "−",
                                                    discountPct,
                                                    "%"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                lineNumber: 397,
                                                columnNumber: 17
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "jsx-9e5c530e7b964156" + " " + "pdv2-badge-cod",
                                                children: "Cash on Delivery ✓"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                lineNumber: 399,
                                                columnNumber: 15
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                src: mainImage,
                                                alt: (product === null || product === void 0 ? void 0 : product.name) || "product",
                                                className: "jsx-9e5c530e7b964156"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                lineNumber: 400,
                                                columnNumber: 15
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                        lineNumber: 395,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    productImages.length > 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "jsx-9e5c530e7b964156" + " " + "pdv2-thumbs",
                                        children: productImages.slice(0, 5).map((image, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                onClick: ()=>setMainImage(image),
                                                "aria-label": "thumbnail ".concat(index + 1),
                                                className: "jsx-9e5c530e7b964156" + " " + "pdv2-thumb ".concat(mainImage === image ? "active" : ""),
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                    src: image,
                                                    alt: "thumb-".concat(index),
                                                    className: "jsx-9e5c530e7b964156"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                    lineNumber: 413,
                                                    columnNumber: 21
                                                }, ("TURBOPACK compile-time value", void 0))
                                            }, index, false, {
                                                fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                lineNumber: 406,
                                                columnNumber: 19
                                            }, ("TURBOPACK compile-time value", void 0)))
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                        lineNumber: 404,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                lineNumber: 394,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "jsx-9e5c530e7b964156" + " " + "pdv2-info",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "jsx-9e5c530e7b964156" + " " + "pdv2-pill",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                className: "jsx-9e5c530e7b964156" + " " + "ph-fill ph-fire"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                lineNumber: 423,
                                                columnNumber: 15
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            "Best Selling Product"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                        lineNumber: 422,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                        className: "jsx-9e5c530e7b964156" + " " + "pdv2-title",
                                        children: product === null || product === void 0 ? void 0 : product.name
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                        lineNumber: 427,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "jsx-9e5c530e7b964156" + " " + "pdv2-ratingrow",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "jsx-9e5c530e7b964156" + " " + "pdv2-stars",
                                                children: renderStars((product === null || product === void 0 ? void 0 : product.rating) || 0)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                lineNumber: 430,
                                                columnNumber: 15
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "jsx-9e5c530e7b964156" + " " + "pdv2-rv",
                                                children: [
                                                    (product === null || product === void 0 ? void 0 : product.rating) ? Number(product.rating).toFixed(1) : "0.0",
                                                    " (",
                                                    (product === null || product === void 0 ? void 0 : product.review_count) || reviewStats.total || 0,
                                                    " reviews)"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                lineNumber: 433,
                                                columnNumber: 15
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            soldCount ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "jsx-9e5c530e7b964156" + " " + "pdv2-sold",
                                                children: [
                                                    "🔥 ",
                                                    soldCount,
                                                    "+ sold"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                lineNumber: 438,
                                                columnNumber: 17
                                            }, ("TURBOPACK compile-time value", void 0)) : null
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                        lineNumber: 429,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    (product === null || product === void 0 ? void 0 : product.short_description) ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "jsx-9e5c530e7b964156" + " " + "pdv2-tagline",
                                        children: product.short_description
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                        lineNumber: 443,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0)) : null,
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "jsx-9e5c530e7b964156" + " " + "pdv2-pricebox",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "jsx-9e5c530e7b964156" + " " + "pdv2-price-now",
                                                children: [
                                                    "৳",
                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$money$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatMoney"])(finalPrice)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                lineNumber: 448,
                                                columnNumber: 15
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            hasDiscount && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "jsx-9e5c530e7b964156" + " " + "pdv2-price-old",
                                                        children: [
                                                            "৳",
                                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$money$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatMoney"])(regularPrice)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                        lineNumber: 451,
                                                        columnNumber: 19
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "jsx-9e5c530e7b964156" + " " + "pdv2-price-save",
                                                        children: [
                                                            "Save ৳",
                                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$money$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatMoney"])(saveAmount)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                        lineNumber: 452,
                                                        columnNumber: 19
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                ]
                                            }, void 0, true)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                        lineNumber: 447,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    (product === null || product === void 0 ? void 0 : (_product_variants3 = product.variants) === null || _product_variants3 === void 0 ? void 0 : _product_variants3.length) > 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "jsx-9e5c530e7b964156" + " " + "pdv2-label",
                                                children: "📦 Choose Variant"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                lineNumber: 462,
                                                columnNumber: 17
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "jsx-9e5c530e7b964156" + " " + "pdv2-variants",
                                                children: product.variants.map((variant)=>{
                                                    let vAttrs = {};
                                                    try {
                                                        vAttrs = JSON.parse((variant.attributes || "{}").replace(/'/g, '"'));
                                                    } catch (e) {}
                                                    const isSel = selectedVariantId === variant.id;
                                                    var _variant_final_price;
                                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        type: "button",
                                                        onClick: ()=>setSelectedVariantId(variant.id),
                                                        className: "jsx-9e5c530e7b964156" + " " + "pdv2-var ".concat(isSel ? "sel" : ""),
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "jsx-9e5c530e7b964156" + " " + "vt",
                                                                children: variant.name
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                                lineNumber: 481,
                                                                columnNumber: 25
                                                            }, ("TURBOPACK compile-time value", void 0)),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "jsx-9e5c530e7b964156" + " " + "vp",
                                                                children: [
                                                                    "৳",
                                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$money$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatMoney"])((_variant_final_price = variant.final_price) !== null && _variant_final_price !== void 0 ? _variant_final_price : variant.price)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                                lineNumber: 482,
                                                                columnNumber: 25
                                                            }, ("TURBOPACK compile-time value", void 0)),
                                                            Object.keys(vAttrs).length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "jsx-9e5c530e7b964156" + " " + "vsub",
                                                                children: Object.entries(vAttrs).map((param)=>{
                                                                    let [k, v] = param;
                                                                    return "".concat(v);
                                                                }).join(" • ")
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                                lineNumber: 486,
                                                                columnNumber: 27
                                                            }, ("TURBOPACK compile-time value", void 0)),
                                                            variant.available_stock === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "jsx-9e5c530e7b964156" + " " + "vsub vout",
                                                                children: "Out of Stock"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                                lineNumber: 493,
                                                                columnNumber: 27
                                                            }, ("TURBOPACK compile-time value", void 0))
                                                        ]
                                                    }, variant.id, true, {
                                                        fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                        lineNumber: 475,
                                                        columnNumber: 23
                                                    }, ("TURBOPACK compile-time value", void 0));
                                                })
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                lineNumber: 465,
                                                columnNumber: 17
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, void 0, true),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "jsx-9e5c530e7b964156" + " " + "pdv2-qtyrow",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "jsx-9e5c530e7b964156" + " " + "pdv2-qty",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        type: "button",
                                                        onClick: decrementQuantity,
                                                        disabled: quantity <= 1,
                                                        "aria-label": "decrease",
                                                        className: "jsx-9e5c530e7b964156",
                                                        children: "−"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                        lineNumber: 505,
                                                        columnNumber: 17
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                        type: "number",
                                                        value: quantity,
                                                        min: 1,
                                                        max: stockLeft || 1,
                                                        onChange: (e)=>{
                                                            const val = parseInt(e.target.value) || 1;
                                                            if (val >= 1 && val <= stockLeft) setQuantity(val);
                                                        },
                                                        className: "jsx-9e5c530e7b964156"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                        lineNumber: 513,
                                                        columnNumber: 17
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        type: "button",
                                                        onClick: incrementQuantity,
                                                        disabled: quantity >= stockLeft,
                                                        "aria-label": "increase",
                                                        className: "jsx-9e5c530e7b964156",
                                                        children: "+"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                        lineNumber: 523,
                                                        columnNumber: 17
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                lineNumber: 504,
                                                columnNumber: 15
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            stockLeft > 0 ? lowStock ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "jsx-9e5c530e7b964156" + " " + "pdv2-stockleft",
                                                children: [
                                                    "⚡ Only ",
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                        className: "jsx-9e5c530e7b964156",
                                                        children: [
                                                            stockLeft,
                                                            " pcs"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                        lineNumber: 535,
                                                        columnNumber: 28
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    " left — order now!"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                lineNumber: 534,
                                                columnNumber: 19
                                            }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "jsx-9e5c530e7b964156" + " " + "pdv2-stockleft",
                                                children: [
                                                    "✅ In Stock: ",
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                        className: "jsx-9e5c530e7b964156",
                                                        children: [
                                                            stockLeft,
                                                            "+ pcs"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                        lineNumber: 539,
                                                        columnNumber: 33
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                lineNumber: 538,
                                                columnNumber: 19
                                            }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "jsx-9e5c530e7b964156" + " " + "pdv2-stockleft pdv2-stockleft-out",
                                                children: "Out of Stock"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                lineNumber: 543,
                                                columnNumber: 17
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                        lineNumber: 503,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "jsx-9e5c530e7b964156" + " " + "pdv2-codbar",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "jsx-9e5c530e7b964156" + " " + "ic",
                                                children: "💵"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                lineNumber: 551,
                                                columnNumber: 15
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "jsx-9e5c530e7b964156",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "jsx-9e5c530e7b964156" + " " + "ct",
                                                        children: "Cash on Delivery — Pay when you receive"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                        lineNumber: 553,
                                                        columnNumber: 17
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "jsx-9e5c530e7b964156" + " " + "cs",
                                                        children: "Delivery Charge: Inside Dhaka ৳60 • Outside Dhaka ৳120 • Arrives in 2–5 days"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                        lineNumber: 556,
                                                        columnNumber: 17
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                lineNumber: 552,
                                                columnNumber: 15
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                        lineNumber: 550,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "jsx-9e5c530e7b964156" + " " + "pdv2-cta",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                onClick: handleBuyNow,
                                                disabled: buyingNow || cartLoading || !selectedVariant || stockLeft === 0,
                                                className: "jsx-9e5c530e7b964156" + " " + "pdv2-btn pdv2-btn-buy",
                                                children: buyingNow ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            role: "status",
                                                            className: "jsx-9e5c530e7b964156" + " " + "spinner-border spinner-border-sm"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                            lineNumber: 577,
                                                            columnNumber: 21
                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                        "Processing..."
                                                    ]
                                                }, void 0, true) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                                    children: "⚡ Order Now"
                                                }, void 0, false)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                lineNumber: 564,
                                                columnNumber: 15
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                onClick: handleAddToCart,
                                                disabled: addingToCart || cartLoading || !selectedVariant || stockLeft === 0,
                                                className: "jsx-9e5c530e7b964156" + " " + "pdv2-btn pdv2-btn-cart",
                                                children: addingToCart ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            role: "status",
                                                            className: "jsx-9e5c530e7b964156" + " " + "spinner-border spinner-border-sm"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                            lineNumber: 600,
                                                            columnNumber: 21
                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                        "Adding..."
                                                    ]
                                                }, void 0, true) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                                    children: "🛒 Add to Cart"
                                                }, void 0, false)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                lineNumber: 587,
                                                columnNumber: 15
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                        lineNumber: 563,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        href: waUrl,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "jsx-9e5c530e7b964156" + " " + "pdv2-ordernow",
                                        children: [
                                            "💬 Order / Ask via WhatsApp — ",
                                            CALL_NUMBER
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                        lineNumber: 612,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "jsx-9e5c530e7b964156" + " " + "pdv2-trust",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "jsx-9e5c530e7b964156" + " " + "ti",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "jsx-9e5c530e7b964156" + " " + "tic",
                                                        children: "🚚"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                        lineNumber: 624,
                                                        columnNumber: 17
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "jsx-9e5c530e7b964156" + " " + "tt",
                                                        children: "Fast Delivery"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                        lineNumber: 625,
                                                        columnNumber: 17
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "jsx-9e5c530e7b964156" + " " + "ts",
                                                        children: "2–5 Days"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                        lineNumber: 626,
                                                        columnNumber: 17
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                lineNumber: 623,
                                                columnNumber: 15
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "jsx-9e5c530e7b964156" + " " + "ti",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "jsx-9e5c530e7b964156" + " " + "tic",
                                                        children: "🔁"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                        lineNumber: 629,
                                                        columnNumber: 17
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "jsx-9e5c530e7b964156" + " " + "tt",
                                                        children: "7-Day Returns"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                        lineNumber: 630,
                                                        columnNumber: 17
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "jsx-9e5c530e7b964156" + " " + "ts",
                                                        children: "Easy Terms"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                        lineNumber: 631,
                                                        columnNumber: 17
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                lineNumber: 628,
                                                columnNumber: 15
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "jsx-9e5c530e7b964156" + " " + "ti",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "jsx-9e5c530e7b964156" + " " + "tic",
                                                        children: "✅"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                        lineNumber: 634,
                                                        columnNumber: 17
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "jsx-9e5c530e7b964156" + " " + "tt",
                                                        children: "100% Original"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                        lineNumber: 635,
                                                        columnNumber: 17
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "jsx-9e5c530e7b964156" + " " + "ts",
                                                        children: "Guaranteed"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                        lineNumber: 636,
                                                        columnNumber: 17
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                lineNumber: 633,
                                                columnNumber: 15
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "jsx-9e5c530e7b964156" + " " + "ti",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "jsx-9e5c530e7b964156" + " " + "tic",
                                                        children: "🔒"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                        lineNumber: 639,
                                                        columnNumber: 17
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "jsx-9e5c530e7b964156" + " " + "tt",
                                                        children: "Secure Payment"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                        lineNumber: 640,
                                                        columnNumber: 17
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "jsx-9e5c530e7b964156" + " " + "ts",
                                                        children: "bKash/Nagad/COD"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                        lineNumber: 641,
                                                        columnNumber: 17
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                lineNumber: 638,
                                                columnNumber: 15
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                        lineNumber: 622,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    (product === null || product === void 0 ? void 0 : (_product_store = product.store) === null || _product_store === void 0 ? void 0 : _product_store.name) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        href: (product === null || product === void 0 ? void 0 : (_product_store1 = product.store) === null || _product_store1 === void 0 ? void 0 : _product_store1.id) ? "/shop?store=".concat(product.store.id) : "/vendor",
                                        className: "pdv2-soldby",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "jsx-9e5c530e7b964156" + " " + "logo",
                                                children: product.store.logo ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                    src: product.store.logo,
                                                    alt: product.store.name,
                                                    className: "jsx-9e5c530e7b964156"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                    lineNumber: 657,
                                                    columnNumber: 21
                                                }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                    className: "jsx-9e5c530e7b964156" + " " + "ph-fill ph-storefront"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                    lineNumber: 662,
                                                    columnNumber: 21
                                                }, ("TURBOPACK compile-time value", void 0))
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                lineNumber: 655,
                                                columnNumber: 17
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "jsx-9e5c530e7b964156" + " " + "info",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "jsx-9e5c530e7b964156" + " " + "lbl",
                                                        children: "Sold by"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                        lineNumber: 666,
                                                        columnNumber: 19
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "jsx-9e5c530e7b964156" + " " + "nm",
                                                        children: product.store.name
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                        lineNumber: 667,
                                                        columnNumber: 19
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                lineNumber: 665,
                                                columnNumber: 17
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "jsx-9e5c530e7b964156" + " " + "visit",
                                                children: [
                                                    "Visit Store ",
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                        className: "jsx-9e5c530e7b964156" + " " + "ph ph-arrow-right"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                        lineNumber: 670,
                                                        columnNumber: 31
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                lineNumber: 669,
                                                columnNumber: 17
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                        lineNumber: 647,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                lineNumber: 421,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                        lineNumber: 392,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "jsx-9e5c530e7b964156" + " " + "pdv2-section pdv2-tabsection",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                role: "tablist",
                                className: "jsx-9e5c530e7b964156" + " " + "pdv2-tabbar",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        role: "tab",
                                        "aria-selected": activeTab === "description",
                                        onClick: ()=>setActiveTab("description"),
                                        className: "jsx-9e5c530e7b964156" + " " + "pdv2-tab ".concat(activeTab === "description" ? "active" : ""),
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                className: "jsx-9e5c530e7b964156" + " " + "ph ph-info"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                lineNumber: 687,
                                                columnNumber: 15
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "jsx-9e5c530e7b964156",
                                                children: "DESCRIPTION"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                lineNumber: 688,
                                                columnNumber: 15
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                        lineNumber: 680,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        role: "tab",
                                        "aria-selected": activeTab === "reviews",
                                        onClick: ()=>setActiveTab("reviews"),
                                        className: "jsx-9e5c530e7b964156" + " " + "pdv2-tab ".concat(activeTab === "reviews" ? "active" : ""),
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                className: "jsx-9e5c530e7b964156" + " " + "ph-fill ph-star"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                lineNumber: 697,
                                                columnNumber: 15
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "jsx-9e5c530e7b964156",
                                                children: [
                                                    "REVIEWS",
                                                    reviewStats.total ? " (".concat(reviewStats.total, ")") : ""
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                lineNumber: 698,
                                                columnNumber: 15
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                        lineNumber: 690,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                lineNumber: 679,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0)),
                            activeTab === "description" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "jsx-9e5c530e7b964156" + " " + "pdv2-desc",
                                children: [
                                    (product === null || product === void 0 ? void 0 : product.description) ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        dangerouslySetInnerHTML: {
                                            __html: product.description
                                        },
                                        className: "jsx-9e5c530e7b964156" + " " + "pdv2-desc-body"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                        lineNumber: 705,
                                        columnNumber: 17
                                    }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "jsx-9e5c530e7b964156",
                                        children: product === null || product === void 0 ? void 0 : product.short_description
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                        lineNumber: 710,
                                        columnNumber: 17
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    Object.keys(attributes).length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                className: "jsx-9e5c530e7b964156",
                                                children: "✨ Key Features"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                lineNumber: 715,
                                                columnNumber: 19
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                                className: "jsx-9e5c530e7b964156",
                                                children: Object.entries(attributes).map((param)=>{
                                                    let [k, v] = param;
                                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                        className: "jsx-9e5c530e7b964156",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                                className: "jsx-9e5c530e7b964156",
                                                                children: [
                                                                    k,
                                                                    ":"
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                                lineNumber: 719,
                                                                columnNumber: 25
                                                            }, ("TURBOPACK compile-time value", void 0)),
                                                            " ",
                                                            v
                                                        ]
                                                    }, k, true, {
                                                        fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                        lineNumber: 718,
                                                        columnNumber: 23
                                                    }, ("TURBOPACK compile-time value", void 0));
                                                })
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                lineNumber: 716,
                                                columnNumber: 19
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, void 0, true)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                lineNumber: 703,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0)),
                            activeTab === "reviews" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "jsx-9e5c530e7b964156" + " " + "pdv2-reviews",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "jsx-9e5c530e7b964156" + " " + "revtop",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "jsx-9e5c530e7b964156" + " " + "revtop-left",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "jsx-9e5c530e7b964156" + " " + "bignum",
                                                        children: reviewStats.total > 0 ? reviewStats.average : (product === null || product === void 0 ? void 0 : product.rating) ? Number(product.rating).toFixed(1) : "0.0"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                        lineNumber: 732,
                                                        columnNumber: 15
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "jsx-9e5c530e7b964156" + " " + "stars",
                                                        children: renderStars(reviewStats.total > 0 ? reviewStats.average : (product === null || product === void 0 ? void 0 : product.rating) || 0, 18)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                        lineNumber: 739,
                                                        columnNumber: 15
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "jsx-9e5c530e7b964156" + " " + "rcount",
                                                        children: reviewStats.total > 0 ? "".concat(reviewStats.total, " reviews") : "No reviews yet"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                        lineNumber: 747,
                                                        columnNumber: 15
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                lineNumber: 731,
                                                columnNumber: 13
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "jsx-9e5c530e7b964156" + " " + "bars",
                                                children: [
                                                    5,
                                                    4,
                                                    3,
                                                    2,
                                                    1
                                                ].map((star)=>{
                                                    const count = reviewStats.distribution[star] || 0;
                                                    const pct = reviewStats.total > 0 ? Math.round(count / reviewStats.total * 100) : 0;
                                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "jsx-9e5c530e7b964156" + " " + "barrow",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "jsx-9e5c530e7b964156",
                                                                children: [
                                                                    star,
                                                                    "★"
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                                lineNumber: 763,
                                                                columnNumber: 21
                                                            }, ("TURBOPACK compile-time value", void 0)),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "jsx-9e5c530e7b964156" + " " + "bartrack",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    style: {
                                                                        width: "".concat(pct, "%")
                                                                    },
                                                                    className: "jsx-9e5c530e7b964156" + " " + "barfill"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                                    lineNumber: 765,
                                                                    columnNumber: 23
                                                                }, ("TURBOPACK compile-time value", void 0))
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                                lineNumber: 764,
                                                                columnNumber: 21
                                                            }, ("TURBOPACK compile-time value", void 0)),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "jsx-9e5c530e7b964156",
                                                                children: [
                                                                    pct,
                                                                    "%"
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                                lineNumber: 767,
                                                                columnNumber: 21
                                                            }, ("TURBOPACK compile-time value", void 0))
                                                        ]
                                                    }, star, true, {
                                                        fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                        lineNumber: 762,
                                                        columnNumber: 19
                                                    }, ("TURBOPACK compile-time value", void 0));
                                                })
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                lineNumber: 754,
                                                columnNumber: 13
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                        lineNumber: 730,
                                        columnNumber: 11
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    reviewsLoading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            textAlign: "center",
                                            padding: "30px 0"
                                        },
                                        className: "jsx-9e5c530e7b964156",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            role: "status",
                                            className: "jsx-9e5c530e7b964156" + " " + "spinner-border"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                            lineNumber: 776,
                                            columnNumber: 15
                                        }, ("TURBOPACK compile-time value", void 0))
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                        lineNumber: 775,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0)) : reviews.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        style: {
                                            color: "#6B5B4D",
                                            padding: "12px 0"
                                        },
                                        className: "jsx-9e5c530e7b964156",
                                        children: "No reviews yet — be the first to review this product!"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                        lineNumber: 779,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0)) : reviews.slice(0, 6).map((review)=>{
                                        var _review_customer, _review_customer1;
                                        const name = ((_review_customer = review.customer) === null || _review_customer === void 0 ? void 0 : _review_customer.name) || "Customer";
                                        const initial = name.trim().charAt(0).toUpperCase();
                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "jsx-9e5c530e7b964156" + " " + "review",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "jsx-9e5c530e7b964156" + " " + "av",
                                                    children: ((_review_customer1 = review.customer) === null || _review_customer1 === void 0 ? void 0 : _review_customer1.profile_image) ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                        src: review.customer.profile_image,
                                                        alt: name,
                                                        className: "jsx-9e5c530e7b964156"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                        lineNumber: 790,
                                                        columnNumber: 23
                                                    }, ("TURBOPACK compile-time value", void 0)) : initial
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                    lineNumber: 788,
                                                    columnNumber: 19
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "jsx-9e5c530e7b964156",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "jsx-9e5c530e7b964156" + " " + "rname",
                                                            children: [
                                                                name,
                                                                " ",
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "jsx-9e5c530e7b964156" + " " + "verified",
                                                                    children: "✓ Verified Order"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                                    lineNumber: 798,
                                                                    columnNumber: 23
                                                                }, ("TURBOPACK compile-time value", void 0))
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                            lineNumber: 796,
                                                            columnNumber: 21
                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "jsx-9e5c530e7b964156" + " " + "rstars",
                                                            children: renderStars(review.rating, 13)
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                            lineNumber: 800,
                                                            columnNumber: 21
                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "jsx-9e5c530e7b964156" + " " + "rtext",
                                                            children: review.comment
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                            lineNumber: 801,
                                                            columnNumber: 21
                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                        review.image && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                            src: review.image,
                                                            alt: "review",
                                                            className: "jsx-9e5c530e7b964156" + " " + "rimg"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                            lineNumber: 803,
                                                            columnNumber: 23
                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "jsx-9e5c530e7b964156" + " " + "rdate",
                                                            children: formatDate(review.created_at)
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                            lineNumber: 809,
                                                            columnNumber: 21
                                                        }, ("TURBOPACK compile-time value", void 0))
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                    lineNumber: 795,
                                                    columnNumber: 19
                                                }, ("TURBOPACK compile-time value", void 0))
                                            ]
                                        }, review.id, true, {
                                            fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                            lineNumber: 787,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0));
                                    }),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "jsx-9e5c530e7b964156" + " " + "pdv2-write",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                className: "jsx-9e5c530e7b964156",
                                                children: "📝 Write a Review"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                lineNumber: 818,
                                                columnNumber: 13
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            !user ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "jsx-9e5c530e7b964156",
                                                children: [
                                                    "Please",
                                                    " ",
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                        href: "/login",
                                                        style: {
                                                            color: "#299e60",
                                                            fontWeight: 700
                                                        },
                                                        children: "login"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                        lineNumber: 822,
                                                        columnNumber: 17
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    " ",
                                                    "to write a review."
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                lineNumber: 820,
                                                columnNumber: 15
                                            }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                                                onSubmit: handleSubmitReview,
                                                className: "jsx-9e5c530e7b964156",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "jsx-9e5c530e7b964156" + " " + "pdv2-write-row",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                style: {
                                                                    fontWeight: 600
                                                                },
                                                                className: "jsx-9e5c530e7b964156",
                                                                children: "Your Rating:"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                                lineNumber: 830,
                                                                columnNumber: 19
                                                            }, ("TURBOPACK compile-time value", void 0)),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "jsx-9e5c530e7b964156" + " " + "pdv2-write-stars",
                                                                children: [
                                                                    1,
                                                                    2,
                                                                    3,
                                                                    4,
                                                                    5
                                                                ].map((star)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                        type: "button",
                                                                        onClick: ()=>setReviewForm((prev)=>({
                                                                                    ...prev,
                                                                                    rating: star
                                                                                })),
                                                                        style: {
                                                                            background: "transparent",
                                                                            border: "none",
                                                                            cursor: "pointer",
                                                                            color: star <= reviewForm.rating ? "#F59E0B" : "#E5D9C5",
                                                                            fontSize: "22px",
                                                                            padding: 0
                                                                        },
                                                                        className: "jsx-9e5c530e7b964156",
                                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                                            className: "jsx-9e5c530e7b964156" + " " + "ph-fill ph-star"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                                            lineNumber: 849,
                                                                            columnNumber: 25
                                                                        }, ("TURBOPACK compile-time value", void 0))
                                                                    }, star, false, {
                                                                        fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                                        lineNumber: 833,
                                                                        columnNumber: 23
                                                                    }, ("TURBOPACK compile-time value", void 0)))
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                                lineNumber: 831,
                                                                columnNumber: 19
                                                            }, ("TURBOPACK compile-time value", void 0))
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                        lineNumber: 829,
                                                        columnNumber: 17
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                                                        rows: 4,
                                                        placeholder: "Share your experience with this product...",
                                                        value: reviewForm.comment,
                                                        onChange: (e)=>setReviewForm((prev)=>({
                                                                    ...prev,
                                                                    comment: e.target.value
                                                                })),
                                                        required: true,
                                                        className: "jsx-9e5c530e7b964156" + " " + "pdv2-textarea"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                        lineNumber: 854,
                                                        columnNumber: 17
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        style: {
                                                            fontSize: 12,
                                                            color: "#6B5B4D",
                                                            margin: "8px 0"
                                                        },
                                                        className: "jsx-9e5c530e7b964156",
                                                        children: "You can only review products you have purchased and received."
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                        lineNumber: 867,
                                                        columnNumber: 17
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        type: "submit",
                                                        disabled: submittingReview,
                                                        style: {
                                                            width: "auto",
                                                            padding: "12px 28px"
                                                        },
                                                        className: "jsx-9e5c530e7b964156" + " " + "pdv2-btn pdv2-btn-buy",
                                                        children: submittingReview ? "Submitting..." : "Submit Review"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                        lineNumber: 870,
                                                        columnNumber: 17
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                                lineNumber: 828,
                                                columnNumber: 15
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                        lineNumber: 817,
                                        columnNumber: 11
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                lineNumber: 729,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                        lineNumber: 678,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "jsx-9e5c530e7b964156" + " " + "pdv2-section pdv2-faq",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "jsx-9e5c530e7b964156",
                                children: "❓ Frequently Asked Questions"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                lineNumber: 887,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("details", {
                                open: true,
                                className: "jsx-9e5c530e7b964156",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("summary", {
                                        className: "jsx-9e5c530e7b964156",
                                        children: "Is Cash on Delivery (COD) available?"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                        lineNumber: 889,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "jsx-9e5c530e7b964156",
                                        children: "Yes! Cash on Delivery is available across all of Bangladesh. Inspect the product on arrival, then pay."
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                        lineNumber: 890,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                lineNumber: 888,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("details", {
                                className: "jsx-9e5c530e7b964156",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("summary", {
                                        className: "jsx-9e5c530e7b964156",
                                        children: "What is the delivery charge and how long will it take?"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                        lineNumber: 895,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "jsx-9e5c530e7b964156",
                                        children: "Inside Dhaka ৳60, outside Dhaka ৳120. Orders usually arrive within 2–5 working days."
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                        lineNumber: 896,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                lineNumber: 894,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("details", {
                                className: "jsx-9e5c530e7b964156",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("summary", {
                                        className: "jsx-9e5c530e7b964156",
                                        children: "Can I return the product if I don't like it?"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                        lineNumber: 901,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "jsx-9e5c530e7b964156",
                                        children: "Yes, we offer a 7-day return policy. If the product is in original condition, it can be returned or exchanged."
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                        lineNumber: 902,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                lineNumber: 900,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("details", {
                                className: "jsx-9e5c530e7b964156",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("summary", {
                                        className: "jsx-9e5c530e7b964156",
                                        children: "How do I place an order?"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                        lineNumber: 907,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "jsx-9e5c530e7b964156",
                                        children: [
                                            'Click the "Order Now" button, or place your order directly via WhatsApp / phone at ',
                                            CALL_NUMBER,
                                            "."
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                        lineNumber: 908,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                lineNumber: 906,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                        lineNumber: 886,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    (product === null || product === void 0 ? void 0 : (_product_related_products = product.related_products) === null || _product_related_products === void 0 ? void 0 : _product_related_products.length) > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "jsx-9e5c530e7b964156" + " " + "pdv2-section",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "jsx-9e5c530e7b964156",
                                children: "🔗 Related Products"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                lineNumber: 922,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "jsx-9e5c530e7b964156" + " " + "row g-4",
                                children: product.related_products.map((relatedProduct)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "jsx-9e5c530e7b964156" + " " + "col-sm-6 col-lg-4 col-xl-3",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ProductTabSection$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ProductCard"], {
                                            product: relatedProduct
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                            lineNumber: 929,
                                            columnNumber: 19
                                        }, ("TURBOPACK compile-time value", void 0))
                                    }, relatedProduct.id, false, {
                                        fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                        lineNumber: 925,
                                        columnNumber: 17
                                    }, ("TURBOPACK compile-time value", void 0)))
                            }, void 0, false, {
                                fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                                lineNumber: 923,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                        lineNumber: 921,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                lineNumber: 377,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "jsx-9e5c530e7b964156" + " " + "pdv2-mobilebuy",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "jsx-9e5c530e7b964156" + " " + "mp",
                        children: [
                            "৳",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$money$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatMoney"])(finalPrice)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                        lineNumber: 939,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: handleBuyNow,
                        disabled: buyingNow || cartLoading || !selectedVariant || stockLeft === 0,
                        className: "jsx-9e5c530e7b964156" + " " + "mbtn",
                        children: "⚡ Order Now"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                        lineNumber: 940,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ProductDetailsTwo.jsx",
                lineNumber: 938,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                id: "9e5c530e7b964156",
                children: '.pdv2{--pdv2-bg:#f7faf8;--pdv2-card:#fff;--pdv2-ink:#1f2937;--pdv2-ink-soft:#6b7280;--pdv2-line:#e5e7eb;--pdv2-buy:#299e60;--pdv2-buy-dark:#1f7a4a;--pdv2-cod:#15803d;--pdv2-cod-soft:#e6f4ea;--pdv2-gold:#f59e0b;--pdv2-accent:#fa7800;--pdv2-accent-soft:#fff1e0;--pdv2-shadow:0 10px 30px -12px rgba(40,80,60,.18);background:var(--pdv2-bg);color:var(--pdv2-ink);background-image:radial-gradient(circle at 12% 8%,rgba(41,158,96,.04),transparent 35%),radial-gradient(circle at 90% 30%,rgba(250,120,0,.04),transparent 40%);padding:24px 0 120px;font-family:Hind Siliguri,Quicksand,-apple-system,BlinkMacSystemFont,sans-serif;line-height:1.6}@media (min-width:880px){.pdv2{padding-bottom:60px}}.pdv2 *,:before,:after{box-sizing:border-box}.pdv2 a{color:inherit;text-decoration:none}.pdv2-wrap{max-width:1440px;margin:0 auto;padding:0 16px}@media (min-width:768px){.pdv2-wrap{padding:0 32px}}@media (min-width:1280px){.pdv2-wrap{padding:0 48px}}@media (min-width:1600px){.pdv2-wrap{max-width:1560px;padding:0 56px}}.pdv2-crumb{color:var(--pdv2-ink-soft);padding:4px 0 14px;font-size:13px}.pdv2-crumb b{color:var(--pdv2-ink)}.pdv2-crumb a:hover{color:var(--pdv2-buy)}.pdv2-grid{grid-template-columns:1fr;align-items:start;gap:22px;padding:8px 0 30px;display:grid}@media (min-width:768px){.pdv2-grid{grid-template-columns:minmax(0,1fr) minmax(0,1.05fr);align-items:start;gap:40px}}@media (min-width:1200px){.pdv2-grid{grid-template-columns:minmax(0,.95fr) minmax(0,1.15fr);gap:56px}}@media (min-width:1440px){.pdv2-grid{grid-template-columns:minmax(0,.9fr) minmax(0,1.2fr);gap:72px}}.pdv2-gallery{align-self:start}@media (min-width:768px){.pdv2-gallery{scrollbar-width:thin;align-self:start;max-height:calc(100vh - 110px);position:-webkit-sticky;position:sticky;top:90px;overflow-y:auto}.pdv2-gallery::-webkit-scrollbar{width:4px}.pdv2-gallery::-webkit-scrollbar-thumb{background:var(--pdv2-line);border-radius:4px}}.pdv2-mainimg{aspect-ratio:1;border:1px solid var(--pdv2-line);box-shadow:var(--pdv2-shadow);background:#fff;border-radius:20px;justify-content:center;align-items:center;display:flex;position:relative;overflow:hidden}.pdv2-mainimg img{object-fit:contain;max-width:100%;max-height:100%}.pdv2-badge-off{background:var(--pdv2-accent);color:#fff;z-index:2;border-radius:999px;padding:5px 12px;font-family:Bricolage Grotesque,sans-serif;font-size:13px;font-weight:700;position:absolute;top:14px;left:14px}.pdv2-badge-cod{background:var(--pdv2-cod);color:#fff;z-index:2;border-radius:999px;padding:5px 11px;font-size:12px;font-weight:600;position:absolute;top:14px;right:14px}.pdv2-thumbs{grid-template-columns:repeat(5,1fr);gap:8px;margin-top:10px;display:grid}.pdv2-thumb{aspect-ratio:1;border:1.5px solid var(--pdv2-line);cursor:pointer;background:#fff;border-radius:12px;justify-content:center;align-items:center;padding:4px;transition:all .18s;display:flex}.pdv2-thumb img{object-fit:contain;max-width:100%;max-height:100%}.pdv2-thumb.active,.pdv2-thumb:hover{border-color:var(--pdv2-buy)}.pdv2-info{flex-direction:column;display:flex}.pdv2-pill{background:var(--pdv2-cod-soft);color:var(--pdv2-cod);border-radius:999px;align-self:flex-start;align-items:center;gap:6px;margin-bottom:12px;padding:5px 11px;font-size:12.5px;font-weight:600;display:inline-flex}.pdv2-title{letter-spacing:-.2px;color:var(--pdv2-ink);margin:0 0 8px;font-size:23px;font-weight:700;line-height:1.35}@media (min-width:880px){.pdv2-title{font-size:26px}}@media (min-width:1280px){.pdv2-title{font-size:30px;line-height:1.3}}.pdv2-ratingrow{flex-wrap:wrap;align-items:center;gap:10px;margin:6px 0;display:flex}.pdv2-stars{gap:1px;display:inline-flex}.pdv2-rv{color:var(--pdv2-ink-soft);font-size:13.5px}.pdv2-sold{color:var(--pdv2-cod);font-size:13px;font-weight:600}.pdv2-tagline{border-left:4px solid var(--pdv2-gold);color:var(--pdv2-ink);background:#fff6e9;border-radius:0 12px 12px 0;margin:14px 0 18px;padding:11px 14px;font-size:15px;font-weight:600}.pdv2-pricebox{flex-wrap:wrap;align-items:baseline;gap:12px;display:flex}.pdv2-price-now{color:var(--pdv2-buy);font-family:Bricolage Grotesque,sans-serif;font-size:38px;font-weight:800;line-height:1}@media (min-width:1280px){.pdv2-price-now{font-size:44px}}.pdv2-price-old{color:var(--pdv2-ink-soft);font-size:19px;text-decoration:line-through}.pdv2-price-save{background:var(--pdv2-accent-soft);color:var(--pdv2-accent);border-radius:8px;padding:3px 10px;font-size:13px;font-weight:700}.pdv2-label{color:var(--pdv2-ink);align-items:center;gap:8px;margin:20px 0 10px;font-size:14px;font-weight:700;display:flex}.pdv2-variants{grid-template-columns:repeat(auto-fill,minmax(110px,1fr));gap:9px;display:grid}.pdv2-var{border:1.5px solid var(--pdv2-line);text-align:center;cursor:pointer;background:#fff;border-radius:14px;padding:12px 8px;font-family:inherit;transition:all .18s}.pdv2-var .vt{color:var(--pdv2-ink);font-size:14px;font-weight:700}.pdv2-var .vp{color:var(--pdv2-ink);margin-top:3px;font-family:Bricolage Grotesque,sans-serif;font-size:16px;font-weight:700}.pdv2-var .vsub{color:var(--pdv2-cod);margin-top:2px;font-size:11px;font-weight:600}.pdv2-var .vout{color:var(--pdv2-buy)}.pdv2-var.sel{border-color:var(--pdv2-buy);background:#ecf8f1;box-shadow:0 0 0 3px rgba(41,158,96,.15)}.pdv2-var:hover{border-color:var(--pdv2-buy)}.pdv2-qtyrow{flex-wrap:wrap;align-items:center;gap:14px;margin:18px 0;display:flex}.pdv2-qty{border:1.5px solid var(--pdv2-line);background:#fff;border-radius:12px;align-items:center;display:flex;overflow:hidden}.pdv2-qty button{cursor:pointer;width:42px;height:42px;color:var(--pdv2-ink);background:#fff;border:none;font-family:Bricolage Grotesque,sans-serif;font-size:20px}.pdv2-qty button:hover:not(:disabled){background:var(--pdv2-bg)}.pdv2-qty button:disabled{opacity:.35;cursor:not-allowed}.pdv2-qty input{text-align:center;-moz-appearance:textfield;border:none;outline:none;width:50px;height:42px;font-family:Bricolage Grotesque,sans-serif;font-size:16px;font-weight:700}.pdv2-qty input::-webkit-outer-spin-button{-webkit-appearance:none}.pdv2-qty input::-webkit-inner-spin-button{-webkit-appearance:none}.pdv2-stockleft{color:var(--pdv2-ink-soft);font-size:13px}.pdv2-stockleft b{color:var(--pdv2-buy)}.pdv2-stockleft-out{color:var(--pdv2-buy);font-weight:700}.pdv2-codbar{background:var(--pdv2-cod-soft);border:1px solid #c5e6cf;border-radius:14px;gap:12px;margin:8px 0 18px;padding:14px 16px;display:flex}.pdv2-codbar .ic{font-size:26px}.pdv2-codbar .ct{color:var(--pdv2-cod);font-size:15px;font-weight:700}.pdv2-codbar .cs{color:#2e5a3c;font-size:13px}.pdv2-cta{grid-template-columns:1fr 1fr;gap:12px;display:grid}@media (max-width:480px){.pdv2-cta{grid-template-columns:1fr}}.pdv2-btn{cursor:pointer;border:none;border-radius:14px;justify-content:center;align-items:center;gap:8px;padding:16px;font-family:Hind Siliguri,sans-serif;font-size:16px;font-weight:700;transition:all .18s;display:inline-flex}.pdv2-btn:disabled{opacity:.65;cursor:not-allowed}.pdv2-btn-buy{background:var(--pdv2-buy);color:#fff;box-shadow:0 8px 20px -6px rgba(41,158,96,.5)}.pdv2-btn-buy:hover:not(:disabled){background:var(--pdv2-buy-dark);transform:translateY(-1px)}.pdv2-btn-cart{color:var(--pdv2-ink);border:1.5px solid var(--pdv2-line);background:#fff}.pdv2-btn-cart:hover:not(:disabled){border-color:var(--pdv2-ink)}.pdv2-ordernow{background:#fff;border:1.5px solid #d6f0df;border-radius:14px;justify-content:center;align-items:center;gap:9px;margin-top:12px;padding:13px;font-size:14.5px;font-weight:700;display:flex;color:var(--pdv2-cod)!important}.pdv2-ordernow:hover{background:#f2fbf5}.pdv2-trust{grid-template-columns:repeat(2,1fr);gap:10px;margin-top:20px;display:grid}@media (min-width:520px){.pdv2-trust{grid-template-columns:repeat(4,1fr)}}.pdv2-trust .ti{border:1px solid var(--pdv2-line);text-align:center;background:#fff;border-radius:12px;padding:12px}.pdv2-trust .tic{font-size:22px}.pdv2-trust .tt{margin-top:4px;font-size:12.5px;font-weight:700}.pdv2-trust .ts{color:var(--pdv2-ink-soft);font-size:11px}.pdv2-soldby{border:1px solid var(--pdv2-line);background:#fff;border-radius:14px;align-items:center;gap:14px;margin-top:18px;padding:14px 18px;text-decoration:none;transition:all .18s;display:flex;color:var(--pdv2-ink)!important}.pdv2-soldby:hover{border-color:var(--pdv2-buy);transform:translateY(-1px);box-shadow:0 6px 18px -10px rgba(41,158,96,.35)}.pdv2-soldby .logo{width:54px;height:54px;color:var(--pdv2-buy);border:1px solid var(--pdv2-line);background:#fff;border-radius:12px;flex-shrink:0;justify-content:center;align-items:center;font-size:22px;display:flex;overflow:hidden}.pdv2-soldby .logo img{object-fit:cover;width:100%;height:100%}.pdv2-soldby .info{flex:1;min-width:0}.pdv2-soldby .lbl{color:var(--pdv2-ink-soft);text-transform:uppercase;letter-spacing:.4px;font-size:11.5px;font-weight:600;line-height:1.2}.pdv2-soldby .nm{color:var(--pdv2-ink);text-overflow:ellipsis;white-space:nowrap;margin-top:2px;font-size:15px;font-weight:700;overflow:hidden}.pdv2-soldby .visit{color:var(--pdv2-buy);background:#ecf8f1;border-radius:999px;flex-shrink:0;align-items:center;gap:5px;padding:7px 12px;font-size:12.5px;font-weight:700;transition:all .18s;display:inline-flex}.pdv2-soldby:hover .visit{background:var(--pdv2-buy);color:#fff}.pdv2-soldby .visit i{font-size:13px;transition:transform .18s}.pdv2-soldby:hover .visit i{transform:translate(2px)}@media (max-width:480px){.pdv2-soldby .visit span{display:none}}.pdv2-tabsection{overflow:hidden;padding:0!important}.pdv2-tabbar{border-bottom:1px solid var(--pdv2-line);background:#faf7f2;gap:8px;padding:0 18px;display:flex}@media (min-width:768px){.pdv2-tabbar{gap:32px;padding:0 36px}}.pdv2-tab{letter-spacing:1px;text-transform:uppercase;color:var(--pdv2-ink-soft);cursor:pointer;background:0 0;border:none;border-bottom:2px solid transparent;outline:none;align-items:center;gap:8px;margin-bottom:-1px;padding:18px 6px;font-family:inherit;font-size:13px;font-weight:700;transition:color .18s,border-color .18s;display:inline-flex;position:relative}.pdv2-tab i{font-size:17px}.pdv2-tab:hover{color:var(--pdv2-ink)}.pdv2-tab.active{color:var(--pdv2-ink);border-bottom-color:var(--pdv2-gold)}.pdv2-tabsection>.pdv2-desc,.pdv2-tabsection>.pdv2-reviews{padding:24px}@media (min-width:880px){.pdv2-tabsection>.pdv2-desc,.pdv2-tabsection>.pdv2-reviews{padding:32px 36px}}@media (min-width:1280px){.pdv2-tabsection>.pdv2-desc,.pdv2-tabsection>.pdv2-reviews{padding:40px 48px}}.pdv2-section{background:var(--pdv2-card);border:1px solid var(--pdv2-line);border-radius:20px;margin-bottom:20px;padding:24px;box-shadow:0 4px 18px -14px rgba(60,40,20,.3)}@media (min-width:880px){.pdv2-section{padding:32px 36px}}@media (min-width:1280px){.pdv2-section{border-radius:24px;padding:40px 48px}}.pdv2-section h2{color:var(--pdv2-ink);align-items:center;gap:9px;margin:0 0 16px;font-size:20px;font-weight:700;display:flex}.pdv2-section h3{color:var(--pdv2-accent);margin:18px 0 8px;font-size:16px}.pdv2-desc-body,.pdv2-desc p{color:var(--pdv2-ink);font-size:15px}.pdv2-desc-body img{border-radius:12px;max-width:100%;height:auto;margin:8px 0}.pdv2-desc ul{gap:8px;margin:6px 0;padding:0;list-style:none;display:grid}.pdv2-desc ul li{padding-left:26px;font-size:15px;position:relative}.pdv2-desc ul li:before{content:"✓";color:var(--pdv2-cod);font-weight:800;position:absolute;top:0;left:0}.pdv2-reviews .revtop{border-bottom:1px solid var(--pdv2-line);flex-wrap:wrap;align-items:center;gap:24px;margin-bottom:18px;padding-bottom:18px;display:flex}.pdv2-reviews .revtop-left{text-align:center}.pdv2-reviews .bignum{color:var(--pdv2-ink);font-family:Bricolage Grotesque,sans-serif;font-size:52px;font-weight:800;line-height:1}.pdv2-reviews .rcount{color:var(--pdv2-ink-soft);margin-top:4px;font-size:12px}.pdv2-reviews .bars{flex:1;gap:6px;min-width:200px;display:grid}.pdv2-reviews .barrow{color:var(--pdv2-ink-soft);align-items:center;gap:8px;font-size:12px;display:flex}.pdv2-reviews .bartrack{background:#f0e6d7;border-radius:99px;flex:1;height:7px;overflow:hidden}.pdv2-reviews .barfill{background:var(--pdv2-gold);border-radius:99px;height:100%}.pdv2-reviews .review{border-bottom:1px solid var(--pdv2-line);gap:12px;padding:14px 0;display:flex}.pdv2-reviews .review:last-of-type{border-bottom:none}.pdv2-reviews .av{background:var(--pdv2-accent);color:#fff;border-radius:50%;flex-shrink:0;justify-content:center;align-items:center;width:42px;height:42px;font-family:Bricolage Grotesque,sans-serif;font-weight:700;display:flex;overflow:hidden}.pdv2-reviews .av img{object-fit:cover;width:100%;height:100%}.pdv2-reviews .rname{flex-wrap:wrap;align-items:center;gap:7px;font-size:14.5px;font-weight:700;display:flex}.pdv2-reviews .verified{background:var(--pdv2-cod-soft);color:var(--pdv2-cod);border-radius:99px;padding:1px 7px;font-size:10.5px;font-weight:700}.pdv2-reviews .rstars{gap:1px;margin-top:3px;display:inline-flex}.pdv2-reviews .rtext{color:var(--pdv2-ink);margin-top:4px;font-size:14px}.pdv2-reviews .rimg{object-fit:cover;border-radius:8px;max-width:160px;max-height:120px;margin-top:8px}.pdv2-reviews .rdate{color:var(--pdv2-ink-soft);margin-top:6px;font-size:11.5px}.pdv2-write{border-top:1px dashed var(--pdv2-line);margin-top:28px;padding-top:22px}.pdv2-write-row{flex-wrap:wrap;align-items:center;gap:14px;margin-bottom:10px;display:flex}.pdv2-write-stars{gap:4px;display:inline-flex}.pdv2-textarea{border:1.5px solid var(--pdv2-line);width:100%;color:var(--pdv2-ink);resize:vertical;background:#fff;border-radius:12px;outline:none;padding:12px 14px;font-family:Hind Siliguri,sans-serif;font-size:14px}.pdv2-textarea:focus{border-color:var(--pdv2-buy)}.pdv2-faq details{border:1px solid var(--pdv2-line);background:#fff;border-radius:12px;margin-bottom:10px;padding:2px 16px}.pdv2-faq summary{cursor:pointer;color:var(--pdv2-ink);justify-content:space-between;align-items:center;padding:13px 0;font-size:15px;font-weight:700;list-style:none;display:flex}.pdv2-faq summary::-webkit-details-marker{display:none}.pdv2-faq summary:after{content:"+";color:var(--pdv2-buy);font-family:Bricolage Grotesque,sans-serif;font-size:22px}.pdv2-faq details[open] summary:after{content:"−"}.pdv2-faq p{color:var(--pdv2-ink-soft);margin:0;padding:0 0 14px;font-size:14px}.pdv2-mobilebuy{z-index:55;border-top:1px solid var(--pdv2-line);background:#fff;align-items:center;gap:10px;padding:10px 14px;display:flex;position:fixed;bottom:0;left:0;right:0;box-shadow:0 -6px 20px -10px rgba(0,0,0,.2)}.pdv2-mobilebuy .mp{color:var(--pdv2-buy);white-space:nowrap;font-family:Bricolage Grotesque,sans-serif;font-size:20px;font-weight:800}.pdv2-mobilebuy .mbtn{background:var(--pdv2-buy);color:#fff;cursor:pointer;border:none;border-radius:12px;flex:1;padding:14px;font-family:Hind Siliguri,sans-serif;font-size:15px;font-weight:700}.pdv2-mobilebuy .mbtn:disabled{opacity:.6}@media (min-width:880px){.pdv2-mobilebuy{display:none}}'
            }, void 0, false, void 0, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ProductDetailsTwo.jsx",
        lineNumber: 363,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_s(ProductDetailsTwo, "VZQS3slasDZ0wgAo/fPOa3bGQeo=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$CartContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCart"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$AuthContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAuth"]
    ];
});
_c = ProductDetailsTwo;
const __TURBOPACK__default__export__ = ProductDetailsTwo;
var _c;
__turbopack_context__.k.register(_c, "ProductDetailsTwo");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_81ece952._.js.map