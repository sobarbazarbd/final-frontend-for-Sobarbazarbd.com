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
"[project]/src/components/OrderBumps.module.css [app-client] (css module)", ((__turbopack_context__) => {

__turbopack_context__.v({
  "add": "OrderBumps-module__Y0MgHG__add",
  "badge": "OrderBumps-module__Y0MgHG__badge",
  "card": "OrderBumps-module__Y0MgHG__card",
  "details": "OrderBumps-module__Y0MgHG__details",
  "eyebrow": "OrderBumps-module__Y0MgHG__eyebrow",
  "giftProgress": "OrderBumps-module__Y0MgHG__giftProgress",
  "header": "OrderBumps-module__Y0MgHG__header",
  "imageWrap": "OrderBumps-module__Y0MgHG__imageWrap",
  "navigation": "OrderBumps-module__Y0MgHG__navigation",
  "note": "OrderBumps-module__Y0MgHG__note",
  "placeholder": "OrderBumps-module__Y0MgHG__placeholder",
  "price": "OrderBumps-module__Y0MgHG__price",
  "rail": "OrderBumps-module__Y0MgHG__rail",
  "rotate": "OrderBumps-module__Y0MgHG__rotate",
  "saving": "OrderBumps-module__Y0MgHG__saving",
  "section": "OrderBumps-module__Y0MgHG__section",
  "selected": "OrderBumps-module__Y0MgHG__selected",
  "spinner": "OrderBumps-module__Y0MgHG__spinner",
});
}),
"[project]/src/components/OrderBumps.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>OrderBumps
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$CartContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/CartContext.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-hot-toast/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$OrderBumps$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__ = __turbopack_context__.i("[project]/src/components/OrderBumps.module.css [app-client] (css module)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
const API = ("TURBOPACK compile-time value", "http://localhost:8000") || "http://localhost:8000";
const money = (value)=>Number(value).toLocaleString("en-BD", {
        maximumFractionDigits: 2
    });
function OrderBumps() {
    _s();
    const { cartId, cartItems, fetchCartItems } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$CartContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCart"])();
    const [offers, setOffers] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [giftProgress, setGiftProgress] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [busy, setBusy] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [scrollState, setScrollState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        previous: false,
        next: false
    });
    const rail = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "OrderBumps.useEffect": ()=>{
            if (!cartId) {
                setOffers([]);
                return;
            }
            const controller = new AbortController();
            fetch("".concat(API, "/api/v1.0/customers/carts/").concat(cartId, "/order-bumps/"), {
                signal: controller.signal
            }).then({
                "OrderBumps.useEffect": (response)=>response.ok ? response.json() : null
            }["OrderBumps.useEffect"]).then({
                "OrderBumps.useEffect": (body)=>{
                    var _data_gift_rules;
                    const data = (body === null || body === void 0 ? void 0 : body.data) || body || {};
                    setOffers(data.offers || []);
                    const rule = (_data_gift_rules = data.gift_rules) === null || _data_gift_rules === void 0 ? void 0 : _data_gift_rules.slice().sort({
                        "OrderBumps.useEffect": (a, b)=>a.minimum_products - b.minimum_products
                    }["OrderBumps.useEffect"])[0];
                    setGiftProgress(rule ? {
                        required: rule.minimum_products,
                        count: rule.paid_product_count || 0
                    } : null);
                }
            }["OrderBumps.useEffect"]).catch({
                "OrderBumps.useEffect": (error)=>{
                    if (error.name !== "AbortError") setOffers([]);
                }
            }["OrderBumps.useEffect"]);
            return ({
                "OrderBumps.useEffect": ()=>controller.abort()
            })["OrderBumps.useEffect"];
        }
    }["OrderBumps.useEffect"], [
        cartId,
        cartItems
    ]);
    const syncScroll = ()=>{
        const element = rail.current;
        if (element) setScrollState({
            previous: element.scrollLeft > 2,
            next: element.scrollLeft + element.clientWidth < element.scrollWidth - 2
        });
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "OrderBumps.useEffect": ()=>{
            const element = rail.current;
            if (!element) return;
            syncScroll();
            const observer = new ResizeObserver(syncScroll);
            observer.observe(element);
            return ({
                "OrderBumps.useEffect": ()=>observer.disconnect()
            })["OrderBumps.useEffect"];
        }
    }["OrderBumps.useEffect"], [
        offers
    ]);
    const scroll = (direction)=>{
        const element = rail.current;
        if (element) element.scrollBy({
            left: direction * element.clientWidth * 0.8,
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
        });
    };
    const toggle = async (offer)=>{
        if (busy !== null) return;
        setBusy(offer.id);
        try {
            const response = await fetch("".concat(API, "/api/v1.0/customers/carts/").concat(cartId, "/order-bumps/"), {
                method: offer.selected ? "DELETE" : "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    offer_id: offer.id
                })
            });
            if (!response.ok) {
                var _body_data;
                const body = await response.json().catch(()=>null);
                throw new Error((body === null || body === void 0 ? void 0 : (_body_data = body.data) === null || _body_data === void 0 ? void 0 : _body_data.message) || (body === null || body === void 0 ? void 0 : body.message) || "Offer changed or product is unavailable. Please refresh your cart.");
            }
            setOffers((previous)=>previous.map((item)=>item.id === offer.id ? {
                        ...item,
                        selected: !offer.selected
                    } : item));
            await fetchCartItems(cartId);
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].success(offer.selected ? "Offer removed" : offer.offer_type === "free_gift" ? "Free gift added!" : "Discounted product added");
        } catch (error) {
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].error(error.message);
        } finally{
            setBusy(null);
        }
    };
    if (!offers.length && !giftProgress) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$OrderBumps$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].section,
        "aria-label": "Special checkout offers",
        children: [
            giftProgress && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$OrderBumps$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].giftProgress,
                role: "status",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                className: "ph ph-gift",
                                "aria-hidden": "true"
                            }, void 0, false, {
                                fileName: "[project]/src/components/OrderBumps.jsx",
                                lineNumber: 73,
                                columnNumber: 81
                            }, this),
                            " Buy ",
                            giftProgress.required,
                            " products, get 1 FREE"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/OrderBumps.jsx",
                        lineNumber: 73,
                        columnNumber: 73
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: offers.some((offer)=>offer.offer_type === "free_gift" && offer.selected) ? "Your FREE gift is in your cart!" : giftProgress.count >= giftProgress.required ? offers.some((offer)=>offer.offer_type === "free_gift") ? "Your gift offer is unlocked! Tap + on the FREE GIFT below to claim it." : "Gift threshold reached. If the gift product is already in your cart, keep only one unit of its offered variant to claim it." : "Add ".concat(giftProgress.required - giftProgress.count, " more different paid product(s) to unlock your gift.")
                    }, void 0, false, {
                        fileName: "[project]/src/components/OrderBumps.jsx",
                        lineNumber: 73,
                        columnNumber: 186
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("progress", {
                        value: Math.min(giftProgress.count, giftProgress.required),
                        max: giftProgress.required
                    }, void 0, false, {
                        fileName: "[project]/src/components/OrderBumps.jsx",
                        lineNumber: 73,
                        columnNumber: 721
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                        children: "One gift per order. Gift and order bump items do not count."
                    }, void 0, false, {
                        fileName: "[project]/src/components/OrderBumps.jsx",
                        lineNumber: 73,
                        columnNumber: 821
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/OrderBumps.jsx",
                lineNumber: 73,
                columnNumber: 22
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$OrderBumps$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].header,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$OrderBumps$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].eyebrow,
                                children: "A LITTLE EXTRA, FOR LESS"
                            }, void 0, false, {
                                fileName: "[project]/src/components/OrderBumps.jsx",
                                lineNumber: 75,
                                columnNumber: 12
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                children: "Complete your order"
                            }, void 0, false, {
                                fileName: "[project]/src/components/OrderBumps.jsx",
                                lineNumber: 75,
                                columnNumber: 76
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: "আপনার জন্য বাছাই করা বিশেষ অফার"
                            }, void 0, false, {
                                fileName: "[project]/src/components/OrderBumps.jsx",
                                lineNumber: 75,
                                columnNumber: 104
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/OrderBumps.jsx",
                        lineNumber: 75,
                        columnNumber: 7
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$OrderBumps$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].navigation,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: ()=>scroll(-1),
                                disabled: !scrollState.previous,
                                "aria-label": "Previous offers",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                    className: "ph ph-arrow-left",
                                    "aria-hidden": "true"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/OrderBumps.jsx",
                                    lineNumber: 77,
                                    columnNumber: 120
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/OrderBumps.jsx",
                                lineNumber: 77,
                                columnNumber: 9
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: ()=>scroll(1),
                                disabled: !scrollState.next,
                                "aria-label": "Next offers",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                    className: "ph ph-arrow-right",
                                    "aria-hidden": "true"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/OrderBumps.jsx",
                                    lineNumber: 78,
                                    columnNumber: 111
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/OrderBumps.jsx",
                                lineNumber: 78,
                                columnNumber: 9
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/OrderBumps.jsx",
                        lineNumber: 76,
                        columnNumber: 7
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/OrderBumps.jsx",
                lineNumber: 74,
                columnNumber: 5
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                ref: rail,
                className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$OrderBumps$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].rail,
                onScroll: syncScroll,
                children: offers.map((offer)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                        className: "".concat(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$OrderBumps$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].card, " ").concat(offer.selected ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$OrderBumps$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].selected : ""),
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$OrderBumps$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].imageWrap,
                                children: [
                                    offer.image_url ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                        src: offer.image_url,
                                        alt: offer.product_name,
                                        width: "180",
                                        height: "180",
                                        loading: "lazy",
                                        onError: (event)=>{
                                            event.currentTarget.style.display = "none";
                                        }
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/OrderBumps.jsx",
                                        lineNumber: 84,
                                        columnNumber: 30
                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$OrderBumps$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].placeholder,
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                            className: "ph ph-gift",
                                            "aria-hidden": "true"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/OrderBumps.jsx",
                                            lineNumber: 84,
                                            columnNumber: 231
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/OrderBumps.jsx",
                                        lineNumber: 84,
                                        columnNumber: 194
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$OrderBumps$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].badge,
                                        children: offer.offer_type === "free_gift" ? "FREE GIFT" : "".concat(offer.discount_percent, "% OFF")
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/OrderBumps.jsx",
                                        lineNumber: 85,
                                        columnNumber: 11
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$OrderBumps$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].add,
                                        disabled: busy !== null,
                                        onClick: ()=>toggle(offer),
                                        "aria-pressed": offer.selected,
                                        "aria-label": "".concat(offer.selected ? "Remove" : "Add", " ").concat(offer.product_name),
                                        title: offer.selected ? "Remove offer" : "Add offer",
                                        children: busy === offer.id ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$OrderBumps$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].spinner
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/OrderBumps.jsx",
                                            lineNumber: 87,
                                            columnNumber: 34
                                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                            className: "ph ".concat(offer.selected ? "ph-check" : "ph-plus"),
                                            "aria-hidden": "true"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/OrderBumps.jsx",
                                            lineNumber: 87,
                                            columnNumber: 72
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/OrderBumps.jsx",
                                        lineNumber: 86,
                                        columnNumber: 11
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/OrderBumps.jsx",
                                lineNumber: 83,
                                columnNumber: 9
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$OrderBumps$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].details,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$OrderBumps$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].price,
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                children: offer.offer_type === "free_gift" ? "FREE" : "৳".concat(money(offer.offer_price))
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/OrderBumps.jsx",
                                                lineNumber: 90,
                                                columnNumber: 71
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("del", {
                                                children: [
                                                    "৳",
                                                    money(offer.original_price)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/OrderBumps.jsx",
                                                lineNumber: 90,
                                                columnNumber: 164
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/OrderBumps.jsx",
                                        lineNumber: 90,
                                        columnNumber: 41
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                        children: offer.product_name
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/OrderBumps.jsx",
                                        lineNumber: 90,
                                        columnNumber: 211
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$OrderBumps$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].saving,
                                        children: offer.selected ? "✓ Added · tap ✓ to remove" : offer.already_in_cart ? "Already in cart · tap + to make it FREE" : "Save ৳".concat(money(Number(offer.original_price) - Number(offer.offer_price)))
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/OrderBumps.jsx",
                                        lineNumber: 90,
                                        columnNumber: 240
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/OrderBumps.jsx",
                                lineNumber: 90,
                                columnNumber: 9
                            }, this)
                        ]
                    }, offer.id, true, {
                        fileName: "[project]/src/components/OrderBumps.jsx",
                        lineNumber: 82,
                        columnNumber: 28
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/components/OrderBumps.jsx",
                lineNumber: 81,
                columnNumber: 5
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$OrderBumps$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].note,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                        className: "ph ph-tag",
                        "aria-hidden": "true"
                    }, void 0, false, {
                        fileName: "[project]/src/components/OrderBumps.jsx",
                        lineNumber: 93,
                        columnNumber: 32
                    }, this),
                    " মূল পণ্যটি cart-এ থাকলে প্রতিটি অফারের ১টি পণ্যে ছাড় পাবেন।"
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/OrderBumps.jsx",
                lineNumber: 93,
                columnNumber: 5
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/OrderBumps.jsx",
        lineNumber: 72,
        columnNumber: 10
    }, this);
}
_s(OrderBumps, "pyYskEHqykOi5nk7tgwZx560otM=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$CartContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCart"]
    ];
});
_c = OrderBumps;
var _c;
__turbopack_context__.k.register(_c, "OrderBumps");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/Checkout.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$CartContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/CartContext.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$AuthContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/AuthContext.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-hot-toast/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$metaPixel$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/metaPixel.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dataLayer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/dataLayer.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$OrderBumps$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/OrderBumps.jsx [app-client] (ecmascript)");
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
const API_BASE_URL = ("TURBOPACK compile-time value", "http://localhost:8000") || "http://localhost:8000";
const DELIVERY_LABELS = {
    steadfast: {
        name: "Steadfast",
        eta: "2–3 business days",
        icon: "ph-truck"
    },
    pathao: {
        name: "Pathao",
        eta: "1–2 business days",
        icon: "ph-motorcycle"
    },
    custom: {
        name: "Custom Delivery",
        eta: "Varies",
        icon: "ph-package"
    }
};
/* ─── Reusable Field ─── */ const Field = (param)=>{
    let { label, required, children, hint } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "mb-20",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                className: "d-block fw-medium text-neutral-900 mb-8",
                style: {
                    fontSize: "14px"
                },
                children: [
                    label,
                    required && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-danger ms-4",
                        children: "*"
                    }, void 0, false, {
                        fileName: "[project]/src/components/Checkout.jsx",
                        lineNumber: 30,
                        columnNumber: 20
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/Checkout.jsx",
                lineNumber: 25,
                columnNumber: 5
            }, ("TURBOPACK compile-time value", void 0)),
            children,
            hint && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "d-block mt-4 text-gray-400",
                style: {
                    fontSize: "12px"
                },
                children: hint
            }, void 0, false, {
                fileName: "[project]/src/components/Checkout.jsx",
                lineNumber: 34,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/Checkout.jsx",
        lineNumber: 24,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0));
};
_c = Field;
const Checkout = ()=>{
    _s();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const { cartItems, dropshippingItems, cartId, checkout, loading, deliveryZone, setDeliveryZone } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$CartContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCart"])();
    const { user: authUser, checkAuth } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$AuthContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAuth"])();
    const [isAuthenticated, setIsAuthenticated] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [userData, setUserData] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [formData, setFormData] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        name: "",
        email: "",
        phone: "",
        address: "",
        notes: ""
    });
    const [selectedPayment, setSelectedPayment] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("COD");
    const [selectedDelivery, setSelectedDelivery] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [availableMethods, setAvailableMethods] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [isSubmitting, setIsSubmitting] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Checkout.useEffect": ()=>{
            const token = localStorage.getItem("access_token") || localStorage.getItem("access");
            const rawGp = localStorage.getItem("google_profile");
            let gp = null;
            try {
                gp = rawGp ? JSON.parse(rawGp) : null;
            } catch (e) {
                gp = null;
            }
            if (token || authUser || gp) {
                setIsAuthenticated(true);
            }
            if (authUser || gp) {
                setFormData({
                    "Checkout.useEffect": (prev)=>{
                        var _authUser_customer, _authUser_customer1, _authUser_customer2, _authUser_customer3;
                        return {
                            ...prev,
                            name: prev.name || (authUser === null || authUser === void 0 ? void 0 : authUser.name) || (authUser === null || authUser === void 0 ? void 0 : (_authUser_customer = authUser.customer) === null || _authUser_customer === void 0 ? void 0 : _authUser_customer.name) || (gp === null || gp === void 0 ? void 0 : gp.name) || "",
                            email: prev.email || (authUser === null || authUser === void 0 ? void 0 : authUser.email) || (authUser === null || authUser === void 0 ? void 0 : (_authUser_customer1 = authUser.customer) === null || _authUser_customer1 === void 0 ? void 0 : _authUser_customer1.email) || (gp === null || gp === void 0 ? void 0 : gp.email) || "",
                            phone: prev.phone || ((authUser === null || authUser === void 0 ? void 0 : (_authUser_customer2 = authUser.customer) === null || _authUser_customer2 === void 0 ? void 0 : _authUser_customer2.phone) || (gp === null || gp === void 0 ? void 0 : gp.phone) || "").trim(),
                            address: prev.address || (authUser === null || authUser === void 0 ? void 0 : (_authUser_customer3 = authUser.customer) === null || _authUser_customer3 === void 0 ? void 0 : _authUser_customer3.shipping_address) || (gp === null || gp === void 0 ? void 0 : gp.shipping_address) || ""
                        };
                    }
                }["Checkout.useEffect"]);
            }
            if (token) {
                fetchUserData();
            }
        }
    }["Checkout.useEffect"], [
        authUser
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Checkout.useEffect": ()=>{
            fetch("".concat(API_BASE_URL, "/api/v1.0/stores/delivery/available-methods/")).then({
                "Checkout.useEffect": (r)=>r.ok ? r.json() : null
            }["Checkout.useEffect"]).then({
                "Checkout.useEffect": (data)=>{
                    var _data_methods;
                    if (data === null || data === void 0 ? void 0 : (_data_methods = data.methods) === null || _data_methods === void 0 ? void 0 : _data_methods.length) {
                        setAvailableMethods(data.methods);
                        setSelectedDelivery(data.methods[0]);
                    }
                }
            }["Checkout.useEffect"]).catch({
                "Checkout.useEffect": ()=>{}
            }["Checkout.useEffect"]);
        }
    }["Checkout.useEffect"], []);
    const fetchUserData = async ()=>{
        try {
            const token = localStorage.getItem("access_token") || localStorage.getItem("access");
            if (!token) return;
            const response = await fetch("".concat(API_BASE_URL, "/auth/users/me/"), {
                headers: {
                    Authorization: "JWT ".concat(token)
                }
            });
            if (response.ok) {
                const raw = await response.json();
                var _raw_data;
                const data = (_raw_data = raw === null || raw === void 0 ? void 0 : raw.data) !== null && _raw_data !== void 0 ? _raw_data : raw;
                setUserData(data);
                let gp = null;
                try {
                    const rawGp = localStorage.getItem("google_profile");
                    gp = rawGp ? JSON.parse(rawGp) : null;
                } catch (e) {
                    gp = null;
                }
                const cust = (data === null || data === void 0 ? void 0 : data.customer) || {};
                setFormData((prev)=>({
                        ...prev,
                        name: prev.name || (gp === null || gp === void 0 ? void 0 : gp.name) || cust.name || (data === null || data === void 0 ? void 0 : data.name) || (data === null || data === void 0 ? void 0 : data.username) || "",
                        email: prev.email || (gp === null || gp === void 0 ? void 0 : gp.email) || cust.email || (data === null || data === void 0 ? void 0 : data.email) || "",
                        phone: prev.phone || (cust.phone || (gp === null || gp === void 0 ? void 0 : gp.phone) || "").trim(),
                        address: prev.address || cust.shipping_address || (gp === null || gp === void 0 ? void 0 : gp.shipping_address) || ""
                    }));
            }
        } catch (error) {
            console.error("Error fetching user data:", error);
        }
    };
    /* ─── Calculations ─── */ const subtotal = cartItems.reduce((sum, item)=>sum + (item.discounted_price || 0), 0);
    const exclusiveSubtotal = dropshippingItems.reduce((sum, item)=>sum + (parseFloat(item.subtotal) || 0), 0);
    const totalDiscount = cartItems.reduce((sum, item)=>{
        var _item_variant;
        const originalPrice = (((_item_variant = item.variant) === null || _item_variant === void 0 ? void 0 : _item_variant.price) || 0) * item.quantity;
        return sum + (originalPrice - (item.discounted_price || 0));
    }, 0);
    const shippingCharge = deliveryZone === "IN" ? 60 : 120;
    const total = subtotal + exclusiveSubtotal + shippingCharge;
    const totalItems = cartItems.length + dropshippingItems.length;
    /* ─── Build Pixel content list (covers both regular + dropshipping) ─── */ const buildPixelContents = ()=>{
        const regular = cartItems.map((item)=>{
            const quantity = Number(item.quantity) || 1;
            var _item_discounted_price, _ref;
            const lineTotal = Number((_ref = (_item_discounted_price = item.discounted_price) !== null && _item_discounted_price !== void 0 ? _item_discounted_price : item.total_price) !== null && _ref !== void 0 ? _ref : 0);
            return {
                product: item.product,
                variant: item.variant,
                quantity,
                itemPrice: ("TURBOPACK compile-time truthy", 1) ? lineTotal / quantity : "TURBOPACK unreachable"
            };
        }).filter((entry)=>entry.product || entry.variant);
        const exclusive = dropshippingItems.map((item)=>{
            var _item_product;
            const quantity = Number(item.quantity) || 1;
            const lineTotal = parseFloat(item.subtotal) || 0;
            const productId = item.product_id || ((_item_product = item.product) === null || _item_product === void 0 ? void 0 : _item_product.id) || item.id;
            return {
                contentId: productId ? String(productId) : null,
                product: item.product || {
                    id: productId,
                    name: item.product_name,
                    sku: item.product_code
                },
                variant: item.droploo_image_id ? {
                    sku: "droploo-".concat(item.droploo_image_id)
                } : undefined,
                quantity,
                itemPrice: ("TURBOPACK compile-time truthy", 1) ? lineTotal / quantity : "TURBOPACK unreachable"
            };
        }).filter((entry)=>entry.contentId || entry.product);
        return [
            ...regular,
            ...exclusive
        ];
    };
    /* ─── Build GTM dataLayer items (covers both regular + dropshipping) ─── */ const buildDataLayerItems = ()=>{
        const regular = cartItems.map((item)=>{
            var _item_product, _item_variant, _item_product1, _item_variant1, _item_product_category, _item_product2;
            const qty = Number(item.quantity) || 1;
            var _item_discounted_price, _ref;
            const lineTotal = Number((_ref = (_item_discounted_price = item.discounted_price) !== null && _item_discounted_price !== void 0 ? _item_discounted_price : item.total_price) !== null && _ref !== void 0 ? _ref : 0);
            const name = ((_item_product = item.product) === null || _item_product === void 0 ? void 0 : _item_product.name) || ((_item_variant = item.variant) === null || _item_variant === void 0 ? void 0 : _item_variant.product_name) || item.product_name || "";
            var _item_product_id, _ref1;
            return {
                id: (_ref1 = (_item_product_id = (_item_product1 = item.product) === null || _item_product1 === void 0 ? void 0 : _item_product1.id) !== null && _item_product_id !== void 0 ? _item_product_id : (_item_variant1 = item.variant) === null || _item_variant1 === void 0 ? void 0 : _item_variant1.product) !== null && _ref1 !== void 0 ? _ref1 : item.id,
                name,
                price: ("TURBOPACK compile-time truthy", 1) ? lineTotal / qty : "TURBOPACK unreachable",
                quantity: qty,
                category: ((_item_product2 = item.product) === null || _item_product2 === void 0 ? void 0 : (_item_product_category = _item_product2.category) === null || _item_product_category === void 0 ? void 0 : _item_product_category.name) || ""
            };
        });
        const exclusive = dropshippingItems.map((item)=>{
            var _item_product, _item_product1;
            const qty = Number(item.quantity) || 1;
            const lineTotal = parseFloat(item.subtotal) || 0;
            return {
                id: item.product_id || ((_item_product = item.product) === null || _item_product === void 0 ? void 0 : _item_product.id) || item.id,
                name: item.product_name || ((_item_product1 = item.product) === null || _item_product1 === void 0 ? void 0 : _item_product1.name) || "",
                price: ("TURBOPACK compile-time truthy", 1) ? lineTotal / qty : "TURBOPACK unreachable",
                quantity: qty,
                category: item.size || item.color || ""
            };
        });
        return [
            ...regular,
            ...exclusive
        ].filter((i)=>i.id != null);
    };
    /* ─── Fire InitiateCheckout once when checkout page loads with items ─── */ const [icFired, setIcFired] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Checkout.useEffect": ()=>{
            if (icFired) return;
            if (totalItems === 0) return;
            const contents = buildPixelContents();
            if (!contents.length) return;
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$metaPixel$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["trackInitiateCheckout"])({
                contents,
                value: total,
                numItems: contents.reduce({
                    "Checkout.useEffect": (sum, c)=>sum + (Number(c.quantity) || 1)
                }["Checkout.useEffect"], 0)
            });
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dataLayer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["pushBeginCheckout"])({
                items: buildDataLayerItems(),
                value: subtotal + exclusiveSubtotal
            });
            setIcFired(true);
        }
    }["Checkout.useEffect"], [
        totalItems,
        total,
        icFired
    ]);
    const handleInputChange = (e)=>{
        setFormData((prev)=>({
                ...prev,
                [e.target.name]: e.target.value
            }));
    };
    const normalizeBdPhone = (phoneStr)=>{
        const digits = (phoneStr || "").replace(/\D/g, "");
        if (digits.startsWith("880") && digits.length === 13) {
            return digits.slice(2);
        }
        if (digits.length === 10 && digits.startsWith("1")) {
            return "0" + digits;
        }
        return digits;
    };
    const validateForm = ()=>{
        const required = [
            "name",
            "email",
            "phone",
            "address"
        ];
        for (const field of required){
            if (!formData[field] || !String(formData[field]).trim()) {
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].error("Please fill in ".concat(field.replace(/([A-Z])/g, " $1").toLowerCase()));
                return false;
            }
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].error("Please enter a valid email address");
            return false;
        }
        const normalizedPhone = normalizeBdPhone(formData.phone);
        if (!/^01[3-9]\d{8}$/.test(normalizedPhone)) {
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].error("Please enter a valid Bangladesh phone number (01XXXXXXXXX)");
            return false;
        }
        return true;
    };
    const handleCheckout = async (e)=>{
        e.preventDefault();
        if (!cartId || totalItems === 0) {
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].error("Your cart is empty");
            return;
        }
        if (!validateForm()) return;
        setIsSubmitting(true);
        try {
            const paymentMethodMap = {
                COD: "COD",
                payment2: "OP",
                payment3: "OP"
            };
            const paymentMethod = paymentMethodMap[selectedPayment] || "COD";
            const normalizedPhone = normalizeBdPhone(formData.phone);
            const customerData = {
                name: formData.name.trim(),
                email: formData.email.trim(),
                phone: normalizedPhone
            };
            const result = await checkout(cartId, paymentMethod, deliveryZone, formData.address.trim(), customerData, selectedDelivery);
            if (result.success && checkAuth) {
                checkAuth();
            }
            if (result.success) {
                var _result_order_data, _result_order;
                // Track Purchase for Facebook catalogue matching (covers both regular + dropshipping)
                const purchaseContents = buildPixelContents();
                if (purchaseContents.length > 0) {
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$metaPixel$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["trackPurchase"])({
                        contents: purchaseContents,
                        value: total,
                        numItems: purchaseContents.reduce((sum, item)=>sum + (Number(item.quantity) || 1), 0)
                    });
                }
                // Stash GTM purchase payload for order-success page to fire `purchase` dataLayer event
                try {
                    var _orderObj_data, _orderObj_data1, _orderObj_data2, _orderObj_order, _split, _this, _userData_customer, _userData_customer1, _userData_customer2;
                    const orderObj = result.order || {};
                    const txId = orderObj.transaction_id || orderObj.order_id || orderObj.id || ((_orderObj_data = orderObj.data) === null || _orderObj_data === void 0 ? void 0 : _orderObj_data.id) || ((_orderObj_data1 = orderObj.data) === null || _orderObj_data1 === void 0 ? void 0 : _orderObj_data1.order_id) || ((_orderObj_data2 = orderObj.data) === null || _orderObj_data2 === void 0 ? void 0 : _orderObj_data2.transaction_id) || ((_orderObj_order = orderObj.order) === null || _orderObj_order === void 0 ? void 0 : _orderObj_order.id) || "";
                    const payload = {
                        transactionId: String(txId || Date.now()),
                        items: buildDataLayerItems(),
                        value: total,
                        shipping: shippingCharge,
                        tax: 0,
                        newCustomer: !isAuthenticated,
                        userData: {
                            first_name: ((_this = formData.name || (userData === null || userData === void 0 ? void 0 : (_userData_customer = userData.customer) === null || _userData_customer === void 0 ? void 0 : _userData_customer.name) || "") === null || _this === void 0 ? void 0 : (_split = _this.split(" ")) === null || _split === void 0 ? void 0 : _split[0]) || "",
                            email: formData.email || (userData === null || userData === void 0 ? void 0 : (_userData_customer1 = userData.customer) === null || _userData_customer1 === void 0 ? void 0 : _userData_customer1.email) || (userData === null || userData === void 0 ? void 0 : userData.email) || "" || "",
                            phone: normalizedPhone || (userData === null || userData === void 0 ? void 0 : (_userData_customer2 = userData.customer) === null || _userData_customer2 === void 0 ? void 0 : _userData_customer2.phone) || "" || "",
                            street: formData.address || "",
                            city: "",
                            region: deliveryZone === "IN" ? "BD-13" : "",
                            postal_code: "",
                            country: "BD"
                        }
                    };
                    sessionStorage.setItem("dl_purchase", JSON.stringify(payload));
                } catch (e) {
                /* ignore */ }
                if (result === null || result === void 0 ? void 0 : (_result_order = result.order) === null || _result_order === void 0 ? void 0 : (_result_order_data = _result_order.data) === null || _result_order_data === void 0 ? void 0 : _result_order_data.GatewayPageURL) {
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].success("Redirecting to payment gateway...");
                    window.location.href = result.order.data.GatewayPageURL;
                } else {
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].success("Order placed successfully!");
                    router.push("/order-success");
                }
            } else {
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].error(result.error || "Checkout failed. Please try again.");
                setTimeout(()=>router.push("/order-failed"), 1500);
            }
        } catch (error) {
            console.error("Checkout error:", error);
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].error("An error occurred during checkout");
        } finally{
            setIsSubmitting(false);
        }
    };
    const inputClass = "common-input rounded-8";
    /* ─── Empty / Loading State ─── */ if (loading || totalItems === 0) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
            style: {
                background: "#f5f7f6",
                minHeight: "60vh"
            },
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "container container-lg py-80",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "text-center",
                    children: loading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "spinner-border",
                        role: "status",
                        style: {
                            color: "var(--main-600)"
                        },
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "visually-hidden",
                            children: "Loading..."
                        }, void 0, false, {
                            fileName: "[project]/src/components/Checkout.jsx",
                            lineNumber: 392,
                            columnNumber: 17
                        }, ("TURBOPACK compile-time value", void 0))
                    }, void 0, false, {
                        fileName: "[project]/src/components/Checkout.jsx",
                        lineNumber: 387,
                        columnNumber: 15
                    }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                className: "ph ph-shopping-cart-simple",
                                style: {
                                    fontSize: "64px",
                                    color: "#ccc"
                                }
                            }, void 0, false, {
                                fileName: "[project]/src/components/Checkout.jsx",
                                lineNumber: 396,
                                columnNumber: 17
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h5", {
                                className: "mt-16 text-gray-500",
                                children: "Your cart is empty"
                            }, void 0, false, {
                                fileName: "[project]/src/components/Checkout.jsx",
                                lineNumber: 400,
                                columnNumber: 17
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                href: "/shop",
                                className: "btn rounded-pill px-32 py-12 fw-semibold mt-16",
                                style: {
                                    background: "var(--main-600)",
                                    color: "#fff"
                                },
                                children: "Continue Shopping"
                            }, void 0, false, {
                                fileName: "[project]/src/components/Checkout.jsx",
                                lineNumber: 401,
                                columnNumber: 17
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/Checkout.jsx",
                        lineNumber: 395,
                        columnNumber: 15
                    }, ("TURBOPACK compile-time value", void 0))
                }, void 0, false, {
                    fileName: "[project]/src/components/Checkout.jsx",
                    lineNumber: 385,
                    columnNumber: 11
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/src/components/Checkout.jsx",
                lineNumber: 384,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0))
        }, void 0, false, {
            fileName: "[project]/src/components/Checkout.jsx",
            lineNumber: 383,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0));
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        style: {
            background: "#f5f7f6",
            minHeight: "80vh"
        },
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "container container-lg py-40",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "d-flex align-items-center gap-12 mb-32",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            href: "/cart",
                            className: "d-flex align-items-center gap-6 text-gray-500",
                            style: {
                                fontSize: "14px",
                                textDecoration: "none"
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                    className: "ph ph-shopping-cart",
                                    style: {
                                        fontSize: "18px"
                                    }
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Checkout.jsx",
                                    lineNumber: 426,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0)),
                                "Cart"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/Checkout.jsx",
                            lineNumber: 421,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                            className: "ph ph-caret-right text-gray-300",
                            style: {
                                fontSize: "14px"
                            }
                        }, void 0, false, {
                            fileName: "[project]/src/components/Checkout.jsx",
                            lineNumber: 429,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "fw-semibold",
                            style: {
                                color: "var(--main-600)",
                                fontSize: "14px"
                            },
                            children: "Checkout"
                        }, void 0, false, {
                            fileName: "[project]/src/components/Checkout.jsx",
                            lineNumber: 433,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/Checkout.jsx",
                    lineNumber: 420,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0)),
                !isAuthenticated && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "d-flex align-items-center gap-12 p-16 rounded-12 mb-24",
                    style: {
                        background: "rgba(41,158,96,0.06)",
                        border: "1px solid rgba(41,158,96,0.15)"
                    },
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                            className: "ph ph-info",
                            style: {
                                fontSize: "20px",
                                color: "var(--main-600)"
                            }
                        }, void 0, false, {
                            fileName: "[project]/src/components/Checkout.jsx",
                            lineNumber: 447,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            style: {
                                fontSize: "14px",
                                color: "#3d5248"
                            },
                            children: [
                                "Checking out as guest.",
                                " ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    href: "/login",
                                    className: "fw-semibold",
                                    style: {
                                        color: "var(--main-600)"
                                    },
                                    children: "Login"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Checkout.jsx",
                                    lineNumber: 453,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0)),
                                " ",
                                "for faster checkout next time."
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/Checkout.jsx",
                            lineNumber: 451,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/Checkout.jsx",
                    lineNumber: 440,
                    columnNumber: 11
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                    onSubmit: handleCheckout,
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "row g-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "col-lg-7",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "bg-white rounded-16 p-24 mb-24",
                                        style: {
                                            boxShadow: "0 2px 12px rgba(0,0,0,0.04)"
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "d-flex align-items-center gap-12 mb-20",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "d-flex align-items-center justify-content-center rounded-10",
                                                        style: {
                                                            width: "36px",
                                                            height: "36px",
                                                            background: "rgba(41,158,96,0.1)"
                                                        },
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                            className: "ph ph-package",
                                                            style: {
                                                                fontSize: "18px",
                                                                color: "var(--main-600)"
                                                            }
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/Checkout.jsx",
                                                            lineNumber: 483,
                                                            columnNumber: 21
                                                        }, ("TURBOPACK compile-time value", void 0))
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/Checkout.jsx",
                                                        lineNumber: 475,
                                                        columnNumber: 19
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h6", {
                                                        className: "fw-semibold mb-0",
                                                        children: [
                                                            "Order Items (",
                                                            totalItems,
                                                            ")"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/Checkout.jsx",
                                                        lineNumber: 488,
                                                        columnNumber: 19
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                        href: "/cart",
                                                        className: "ms-auto fw-medium",
                                                        style: {
                                                            fontSize: "13px",
                                                            color: "var(--main-600)"
                                                        },
                                                        children: "Edit Cart"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/Checkout.jsx",
                                                        lineNumber: 491,
                                                        columnNumber: 19
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/Checkout.jsx",
                                                lineNumber: 474,
                                                columnNumber: 17
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "d-flex flex-column gap-12",
                                                children: [
                                                    cartItems.map((item)=>{
                                                        var _item_variant, _item_variant1, _item_product, _item_variant2, _item_product1, _item_variant3, _item_discounted_price;
                                                        const originalPrice = (((_item_variant = item.variant) === null || _item_variant === void 0 ? void 0 : _item_variant.price) || 0) * item.quantity;
                                                        const hasDiscount = originalPrice > (item.discounted_price || 0);
                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "d-flex align-items-center gap-16 p-12 rounded-12",
                                                            style: {
                                                                background: "#fafbfc",
                                                                border: "1px solid #f0f0f0"
                                                            },
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "flex-shrink-0 rounded-10 overflow-hidden",
                                                                    style: {
                                                                        width: "72px",
                                                                        height: "72px",
                                                                        background: "#fff",
                                                                        border: "1px solid #eee"
                                                                    },
                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                                        src: ((_item_variant1 = item.variant) === null || _item_variant1 === void 0 ? void 0 : _item_variant1.image) ? item.variant.image.startsWith("http") ? item.variant.image : "".concat(API_BASE_URL).concat(item.variant.image) : "/assets/images/thumbs/placeholder.png",
                                                                        alt: ((_item_product = item.product) === null || _item_product === void 0 ? void 0 : _item_product.name) || ((_item_variant2 = item.variant) === null || _item_variant2 === void 0 ? void 0 : _item_variant2.name),
                                                                        style: {
                                                                            width: "100%",
                                                                            height: "100%",
                                                                            objectFit: "cover"
                                                                        },
                                                                        onError: (e)=>{
                                                                            e.target.src = "/assets/images/thumbs/placeholder.png";
                                                                        }
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/Checkout.jsx",
                                                                        lineNumber: 523,
                                                                        columnNumber: 27
                                                                    }, ("TURBOPACK compile-time value", void 0))
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/Checkout.jsx",
                                                                    lineNumber: 514,
                                                                    columnNumber: 25
                                                                }, ("TURBOPACK compile-time value", void 0)),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "flex-grow-1",
                                                                    style: {
                                                                        minWidth: 0
                                                                    },
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h6", {
                                                                            className: "fw-semibold mb-2 text-truncate",
                                                                            style: {
                                                                                fontSize: "14px"
                                                                            },
                                                                            children: [
                                                                                ((_item_product1 = item.product) === null || _item_product1 === void 0 ? void 0 : _item_product1.name) || "Product",
                                                                                item.is_free_gift && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                    className: "ms-8 text-success",
                                                                                    style: {
                                                                                        fontSize: "11px"
                                                                                    },
                                                                                    children: "FREE GIFT"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/src/components/Checkout.jsx",
                                                                                    lineNumber: 548,
                                                                                    columnNumber: 84
                                                                                }, ("TURBOPACK compile-time value", void 0))
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/src/components/Checkout.jsx",
                                                                            lineNumber: 544,
                                                                            columnNumber: 27
                                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "d-block text-gray-500",
                                                                            style: {
                                                                                fontSize: "12px"
                                                                            },
                                                                            children: [
                                                                                ((_item_variant3 = item.variant) === null || _item_variant3 === void 0 ? void 0 : _item_variant3.name) || "Variant",
                                                                                " ×",
                                                                                " ",
                                                                                item.quantity
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/src/components/Checkout.jsx",
                                                                            lineNumber: 550,
                                                                            columnNumber: 27
                                                                        }, ("TURBOPACK compile-time value", void 0))
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/components/Checkout.jsx",
                                                                    lineNumber: 543,
                                                                    columnNumber: 25
                                                                }, ("TURBOPACK compile-time value", void 0)),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "text-end flex-shrink-0",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "d-block fw-bold",
                                                                            style: {
                                                                                fontSize: "15px",
                                                                                color: "#1a1a2e"
                                                                            },
                                                                            children: [
                                                                                "৳",
                                                                                (_item_discounted_price = item.discounted_price) === null || _item_discounted_price === void 0 ? void 0 : _item_discounted_price.toFixed(2)
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/src/components/Checkout.jsx",
                                                                            lineNumber: 561,
                                                                            columnNumber: 27
                                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                                        hasDiscount && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "text-decoration-line-through text-gray-400",
                                                                            style: {
                                                                                fontSize: "12px"
                                                                            },
                                                                            children: [
                                                                                "৳",
                                                                                originalPrice.toFixed(2)
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/src/components/Checkout.jsx",
                                                                            lineNumber: 568,
                                                                            columnNumber: 29
                                                                        }, ("TURBOPACK compile-time value", void 0))
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/components/Checkout.jsx",
                                                                    lineNumber: 560,
                                                                    columnNumber: 25
                                                                }, ("TURBOPACK compile-time value", void 0))
                                                            ]
                                                        }, item.id, true, {
                                                            fileName: "[project]/src/components/Checkout.jsx",
                                                            lineNumber: 508,
                                                            columnNumber: 23
                                                        }, ("TURBOPACK compile-time value", void 0));
                                                    }),
                                                    dropshippingItems.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "d-flex align-items-center gap-16 p-12 rounded-12 position-relative",
                                                            style: {
                                                                background: "#fafbfc",
                                                                border: "1px solid #f0f0f0"
                                                            },
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "position-absolute",
                                                                    style: {
                                                                        top: "8px",
                                                                        right: "8px"
                                                                    },
                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "badge bg-danger-600 text-white",
                                                                        style: {
                                                                            fontSize: "10px",
                                                                            padding: "3px 8px"
                                                                        },
                                                                        children: "Exclusive"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/Checkout.jsx",
                                                                        lineNumber: 589,
                                                                        columnNumber: 25
                                                                    }, ("TURBOPACK compile-time value", void 0))
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/Checkout.jsx",
                                                                    lineNumber: 588,
                                                                    columnNumber: 23
                                                                }, ("TURBOPACK compile-time value", void 0)),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "flex-shrink-0 rounded-10 overflow-hidden",
                                                                    style: {
                                                                        width: "72px",
                                                                        height: "72px",
                                                                        background: "#fff",
                                                                        border: "1px solid #eee"
                                                                    },
                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                                        src: item.product_image_url ? item.product_image_url.startsWith("http") ? item.product_image_url : "".concat(API_BASE_URL).concat(item.product_image_url) : "/assets/images/thumbs/placeholder.png",
                                                                        alt: item.product_name || "Exclusive Product",
                                                                        style: {
                                                                            width: "100%",
                                                                            height: "100%",
                                                                            objectFit: "cover"
                                                                        },
                                                                        onError: (e)=>{
                                                                            e.target.src = "/assets/images/thumbs/placeholder.png";
                                                                        }
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/Checkout.jsx",
                                                                        lineNumber: 607,
                                                                        columnNumber: 25
                                                                    }, ("TURBOPACK compile-time value", void 0))
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/Checkout.jsx",
                                                                    lineNumber: 598,
                                                                    columnNumber: 23
                                                                }, ("TURBOPACK compile-time value", void 0)),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "flex-grow-1",
                                                                    style: {
                                                                        minWidth: 0
                                                                    },
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h6", {
                                                                            className: "fw-semibold mb-2 text-truncate",
                                                                            style: {
                                                                                fontSize: "14px"
                                                                            },
                                                                            children: item.product_name || "Exclusive Product"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/components/Checkout.jsx",
                                                                            lineNumber: 627,
                                                                            columnNumber: 25
                                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "d-block text-gray-500",
                                                                            style: {
                                                                                fontSize: "12px"
                                                                            },
                                                                            children: [
                                                                                [
                                                                                    item.size,
                                                                                    item.color
                                                                                ].filter(Boolean).join(" / ") || "N/A",
                                                                                " ×",
                                                                                " ",
                                                                                item.quantity
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/src/components/Checkout.jsx",
                                                                            lineNumber: 633,
                                                                            columnNumber: 25
                                                                        }, ("TURBOPACK compile-time value", void 0))
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/components/Checkout.jsx",
                                                                    lineNumber: 626,
                                                                    columnNumber: 23
                                                                }, ("TURBOPACK compile-time value", void 0)),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "text-end flex-shrink-0",
                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "d-block fw-bold",
                                                                        style: {
                                                                            fontSize: "15px",
                                                                            color: "#1a1a2e"
                                                                        },
                                                                        children: [
                                                                            "৳",
                                                                            parseFloat(item.subtotal || 0).toFixed(2)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/src/components/Checkout.jsx",
                                                                        lineNumber: 644,
                                                                        columnNumber: 25
                                                                    }, ("TURBOPACK compile-time value", void 0))
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/Checkout.jsx",
                                                                    lineNumber: 643,
                                                                    columnNumber: 23
                                                                }, ("TURBOPACK compile-time value", void 0))
                                                            ]
                                                        }, "exclusive-".concat(item.id), true, {
                                                            fileName: "[project]/src/components/Checkout.jsx",
                                                            lineNumber: 582,
                                                            columnNumber: 21
                                                        }, ("TURBOPACK compile-time value", void 0)))
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/Checkout.jsx",
                                                lineNumber: 500,
                                                columnNumber: 17
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/Checkout.jsx",
                                        lineNumber: 470,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "bg-white rounded-16 p-24",
                                        style: {
                                            boxShadow: "0 2px 12px rgba(0,0,0,0.04)"
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "d-flex align-items-center gap-12 mb-20",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "d-flex align-items-center justify-content-center rounded-10",
                                                        style: {
                                                            width: "36px",
                                                            height: "36px",
                                                            background: "rgba(41,158,96,0.1)"
                                                        },
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                            className: "ph ph-map-pin",
                                                            style: {
                                                                fontSize: "18px",
                                                                color: "var(--main-600)"
                                                            }
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/Checkout.jsx",
                                                            lineNumber: 670,
                                                            columnNumber: 21
                                                        }, ("TURBOPACK compile-time value", void 0))
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/Checkout.jsx",
                                                        lineNumber: 662,
                                                        columnNumber: 19
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h6", {
                                                        className: "fw-semibold mb-0",
                                                        children: isAuthenticated ? "Shipping Information" : "Your Details"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/Checkout.jsx",
                                                        lineNumber: 675,
                                                        columnNumber: 19
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/Checkout.jsx",
                                                lineNumber: 661,
                                                columnNumber: 17
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            isAuthenticated && (formData.name || formData.email) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "d-flex align-items-center gap-12 p-14 rounded-10 mb-20",
                                                style: {
                                                    background: "rgba(41,158,96,0.05)",
                                                    border: "1px solid rgba(41,158,96,0.12)"
                                                },
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                        className: "ph-fill ph-check-circle",
                                                        style: {
                                                            fontSize: "20px",
                                                            color: "var(--main-600)"
                                                        }
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/Checkout.jsx",
                                                        lineNumber: 691,
                                                        columnNumber: 21
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        style: {
                                                            fontSize: "13px"
                                                        },
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "fw-semibold d-block",
                                                                style: {
                                                                    color: "#2d4a3e"
                                                                },
                                                                children: [
                                                                    "Ordering as ",
                                                                    formData.name || (authUser === null || authUser === void 0 ? void 0 : authUser.name) || "Customer"
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/Checkout.jsx",
                                                                lineNumber: 696,
                                                                columnNumber: 23
                                                            }, ("TURBOPACK compile-time value", void 0)),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "text-gray-500",
                                                                children: [
                                                                    formData.phone || "Please provide phone number below",
                                                                    formData.email && " | ".concat(formData.email)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/Checkout.jsx",
                                                                lineNumber: 699,
                                                                columnNumber: 23
                                                            }, ("TURBOPACK compile-time value", void 0))
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/Checkout.jsx",
                                                        lineNumber: 695,
                                                        columnNumber: 21
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/Checkout.jsx",
                                                lineNumber: 684,
                                                columnNumber: 19
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "row g-3 mb-8",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "col-md-12",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
                                                            label: "Full Name",
                                                            required: true,
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                type: "text",
                                                                name: "name",
                                                                className: inputClass,
                                                                placeholder: "Enter your full name",
                                                                value: formData.name,
                                                                onChange: handleInputChange,
                                                                required: true
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/Checkout.jsx",
                                                                lineNumber: 711,
                                                                columnNumber: 23
                                                            }, ("TURBOPACK compile-time value", void 0))
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/Checkout.jsx",
                                                            lineNumber: 710,
                                                            columnNumber: 21
                                                        }, ("TURBOPACK compile-time value", void 0))
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/Checkout.jsx",
                                                        lineNumber: 709,
                                                        columnNumber: 19
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "col-md-6",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
                                                            label: "Email Address",
                                                            required: true,
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                type: "email",
                                                                name: "email",
                                                                className: inputClass,
                                                                placeholder: "your@email.com",
                                                                value: formData.email,
                                                                onChange: handleInputChange,
                                                                required: true
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/Checkout.jsx",
                                                                lineNumber: 724,
                                                                columnNumber: 23
                                                            }, ("TURBOPACK compile-time value", void 0))
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/Checkout.jsx",
                                                            lineNumber: 723,
                                                            columnNumber: 21
                                                        }, ("TURBOPACK compile-time value", void 0))
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/Checkout.jsx",
                                                        lineNumber: 722,
                                                        columnNumber: 19
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "col-md-6",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
                                                            label: "Phone Number",
                                                            required: true,
                                                            hint: "Format: 01XXXXXXXXX",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                type: "tel",
                                                                name: "phone",
                                                                className: inputClass,
                                                                placeholder: "01XXXXXXXXX",
                                                                value: formData.phone,
                                                                onChange: handleInputChange,
                                                                required: true
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/Checkout.jsx",
                                                                lineNumber: 737,
                                                                columnNumber: 23
                                                            }, ("TURBOPACK compile-time value", void 0))
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/Checkout.jsx",
                                                            lineNumber: 736,
                                                            columnNumber: 21
                                                        }, ("TURBOPACK compile-time value", void 0))
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/Checkout.jsx",
                                                        lineNumber: 735,
                                                        columnNumber: 19
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/Checkout.jsx",
                                                lineNumber: 708,
                                                columnNumber: 17
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
                                                label: "Shipping Address",
                                                required: true,
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                                                    name: "address",
                                                    className: inputClass,
                                                    placeholder: "House/Flat no, Street, Area, City, Post Code",
                                                    rows: 3,
                                                    value: formData.address,
                                                    onChange: handleInputChange,
                                                    required: true
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/Checkout.jsx",
                                                    lineNumber: 751,
                                                    columnNumber: 19
                                                }, ("TURBOPACK compile-time value", void 0))
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Checkout.jsx",
                                                lineNumber: 750,
                                                columnNumber: 17
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "row g-3",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "col-md-6",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
                                                            label: "Delivery Area",
                                                            required: true,
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                                value: deliveryZone,
                                                                onChange: (e)=>setDeliveryZone(e.target.value),
                                                                className: inputClass,
                                                                required: true,
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                        value: "IN",
                                                                        children: "Inside Dhaka (৳60)"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/Checkout.jsx",
                                                                        lineNumber: 771,
                                                                        columnNumber: 25
                                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                        value: "OUT",
                                                                        children: "Outside Dhaka (৳120)"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/Checkout.jsx",
                                                                        lineNumber: 772,
                                                                        columnNumber: 25
                                                                    }, ("TURBOPACK compile-time value", void 0))
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/Checkout.jsx",
                                                                lineNumber: 765,
                                                                columnNumber: 23
                                                            }, ("TURBOPACK compile-time value", void 0))
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/Checkout.jsx",
                                                            lineNumber: 764,
                                                            columnNumber: 21
                                                        }, ("TURBOPACK compile-time value", void 0))
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/Checkout.jsx",
                                                        lineNumber: 763,
                                                        columnNumber: 19
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "col-md-6",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
                                                            label: "Order Notes",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                type: "text",
                                                                name: "notes",
                                                                className: inputClass,
                                                                placeholder: "Special instructions...",
                                                                value: formData.notes,
                                                                onChange: handleInputChange
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/Checkout.jsx",
                                                                lineNumber: 778,
                                                                columnNumber: 23
                                                            }, ("TURBOPACK compile-time value", void 0))
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/Checkout.jsx",
                                                            lineNumber: 777,
                                                            columnNumber: 21
                                                        }, ("TURBOPACK compile-time value", void 0))
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/Checkout.jsx",
                                                        lineNumber: 776,
                                                        columnNumber: 19
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/Checkout.jsx",
                                                lineNumber: 762,
                                                columnNumber: 17
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/Checkout.jsx",
                                        lineNumber: 657,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Checkout.jsx",
                                lineNumber: 468,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "col-lg-5",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "bg-white rounded-16 p-24 position-sticky",
                                    style: {
                                        top: "100px",
                                        boxShadow: "0 2px 12px rgba(0,0,0,0.04)"
                                    },
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$OrderBumps$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                                            fileName: "[project]/src/components/Checkout.jsx",
                                            lineNumber: 801,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h6", {
                                            className: "fw-semibold mb-20",
                                            children: "Order Summary"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/Checkout.jsx",
                                            lineNumber: 802,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "p-16 rounded-12 mb-20",
                                            style: {
                                                background: "#fafbfc",
                                                border: "1px solid #f0f0f0"
                                            },
                                            children: [
                                                subtotal > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "d-flex justify-content-between mb-12",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "text-gray-500",
                                                            style: {
                                                                fontSize: "14px"
                                                            },
                                                            children: [
                                                                "Products (",
                                                                cartItems.length,
                                                                " items)"
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/Checkout.jsx",
                                                            lineNumber: 811,
                                                            columnNumber: 23
                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "fw-medium",
                                                            style: {
                                                                fontSize: "14px"
                                                            },
                                                            children: [
                                                                "৳",
                                                                subtotal.toFixed(2)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/Checkout.jsx",
                                                            lineNumber: 814,
                                                            columnNumber: 23
                                                        }, ("TURBOPACK compile-time value", void 0))
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/Checkout.jsx",
                                                    lineNumber: 810,
                                                    columnNumber: 21
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                exclusiveSubtotal > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "d-flex justify-content-between mb-12",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "text-gray-500",
                                                            style: {
                                                                fontSize: "14px"
                                                            },
                                                            children: [
                                                                "Exclusive (",
                                                                dropshippingItems.length,
                                                                " items)"
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/Checkout.jsx",
                                                            lineNumber: 821,
                                                            columnNumber: 23
                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "fw-medium",
                                                            style: {
                                                                fontSize: "14px"
                                                            },
                                                            children: [
                                                                "৳",
                                                                exclusiveSubtotal.toFixed(2)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/Checkout.jsx",
                                                            lineNumber: 824,
                                                            columnNumber: 23
                                                        }, ("TURBOPACK compile-time value", void 0))
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/Checkout.jsx",
                                                    lineNumber: 820,
                                                    columnNumber: 21
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                totalDiscount > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "d-flex justify-content-between mb-12",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            style: {
                                                                fontSize: "14px",
                                                                color: "var(--main-600)"
                                                            },
                                                            children: "Discount"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/Checkout.jsx",
                                                            lineNumber: 831,
                                                            columnNumber: 23
                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "fw-medium",
                                                            style: {
                                                                fontSize: "14px",
                                                                color: "var(--main-600)"
                                                            },
                                                            children: [
                                                                "-৳",
                                                                totalDiscount.toFixed(2)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/Checkout.jsx",
                                                            lineNumber: 834,
                                                            columnNumber: 23
                                                        }, ("TURBOPACK compile-time value", void 0))
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/Checkout.jsx",
                                                    lineNumber: 830,
                                                    columnNumber: 21
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "d-flex justify-content-between mb-12",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "text-gray-500",
                                                            style: {
                                                                fontSize: "14px"
                                                            },
                                                            children: "Shipping"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/Checkout.jsx",
                                                            lineNumber: 843,
                                                            columnNumber: 21
                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "fw-medium",
                                                            style: {
                                                                fontSize: "14px"
                                                            },
                                                            children: [
                                                                "৳",
                                                                shippingCharge.toFixed(2)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/Checkout.jsx",
                                                            lineNumber: 846,
                                                            columnNumber: 21
                                                        }, ("TURBOPACK compile-time value", void 0))
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/Checkout.jsx",
                                                    lineNumber: 842,
                                                    columnNumber: 19
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    style: {
                                                        height: "1px",
                                                        background: "#e8e8e8",
                                                        margin: "12px 0"
                                                    }
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/Checkout.jsx",
                                                    lineNumber: 850,
                                                    columnNumber: 19
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "d-flex justify-content-between",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "fw-bold",
                                                            style: {
                                                                fontSize: "17px"
                                                            },
                                                            children: "Total"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/Checkout.jsx",
                                                            lineNumber: 858,
                                                            columnNumber: 21
                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "fw-bold",
                                                            style: {
                                                                fontSize: "17px",
                                                                color: "var(--main-600)"
                                                            },
                                                            children: [
                                                                "৳",
                                                                total.toFixed(2)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/Checkout.jsx",
                                                            lineNumber: 861,
                                                            columnNumber: 21
                                                        }, ("TURBOPACK compile-time value", void 0))
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/Checkout.jsx",
                                                    lineNumber: 857,
                                                    columnNumber: 19
                                                }, ("TURBOPACK compile-time value", void 0))
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/Checkout.jsx",
                                            lineNumber: 805,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        availableMethods.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "mb-20",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                    className: "d-block fw-medium text-neutral-900 mb-12",
                                                    style: {
                                                        fontSize: "14px"
                                                    },
                                                    children: "Delivery Method"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/Checkout.jsx",
                                                    lineNumber: 873,
                                                    columnNumber: 21
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "d-flex flex-column gap-10",
                                                    children: availableMethods.map((method)=>{
                                                        const info = DELIVERY_LABELS[method] || {
                                                            name: method,
                                                            eta: "",
                                                            icon: "ph-truck"
                                                        };
                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                            className: "d-flex align-items-center gap-12 p-14 rounded-10",
                                                            style: {
                                                                border: "1.5px solid ".concat(selectedDelivery === method ? "var(--main-600)" : "#e8e8e8"),
                                                                background: selectedDelivery === method ? "rgba(41,158,96,0.04)" : "#fff",
                                                                cursor: "pointer"
                                                            },
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                    type: "radio",
                                                                    name: "delivery",
                                                                    checked: selectedDelivery === method,
                                                                    onChange: ()=>setSelectedDelivery(method),
                                                                    style: {
                                                                        accentColor: "var(--main-600)",
                                                                        width: "16px",
                                                                        height: "16px"
                                                                    }
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/Checkout.jsx",
                                                                    lineNumber: 899,
                                                                    columnNumber: 29
                                                                }, ("TURBOPACK compile-time value", void 0)),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "d-flex align-items-center justify-content-center rounded-8",
                                                                    style: {
                                                                        width: "36px",
                                                                        height: "36px",
                                                                        background: "rgba(41,158,96,0.1)",
                                                                        flexShrink: 0
                                                                    },
                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                                        className: "ph ".concat(info.icon),
                                                                        style: {
                                                                            fontSize: "18px",
                                                                            color: "var(--main-600)"
                                                                        }
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/Checkout.jsx",
                                                                        lineNumber: 915,
                                                                        columnNumber: 31
                                                                    }, ("TURBOPACK compile-time value", void 0))
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/Checkout.jsx",
                                                                    lineNumber: 906,
                                                                    columnNumber: 29
                                                                }, ("TURBOPACK compile-time value", void 0)),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "fw-semibold d-block",
                                                                            style: {
                                                                                fontSize: "14px"
                                                                            },
                                                                            children: info.name
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/components/Checkout.jsx",
                                                                            lineNumber: 921,
                                                                            columnNumber: 31
                                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                                        info.eta && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "text-gray-400",
                                                                            style: {
                                                                                fontSize: "12px"
                                                                            },
                                                                            children: info.eta
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/components/Checkout.jsx",
                                                                            lineNumber: 925,
                                                                            columnNumber: 33
                                                                        }, ("TURBOPACK compile-time value", void 0))
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/components/Checkout.jsx",
                                                                    lineNumber: 920,
                                                                    columnNumber: 29
                                                                }, ("TURBOPACK compile-time value", void 0))
                                                            ]
                                                        }, method, true, {
                                                            fileName: "[project]/src/components/Checkout.jsx",
                                                            lineNumber: 887,
                                                            columnNumber: 27
                                                        }, ("TURBOPACK compile-time value", void 0));
                                                    })
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/Checkout.jsx",
                                                    lineNumber: 879,
                                                    columnNumber: 21
                                                }, ("TURBOPACK compile-time value", void 0))
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/Checkout.jsx",
                                            lineNumber: 872,
                                            columnNumber: 19
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "mb-20",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                    className: "d-block fw-medium text-neutral-900 mb-12",
                                                    style: {
                                                        fontSize: "14px"
                                                    },
                                                    children: "Payment Method"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/Checkout.jsx",
                                                    lineNumber: 939,
                                                    columnNumber: 19
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                    className: "d-flex align-items-center gap-12 p-14 rounded-10 mb-10",
                                                    style: {
                                                        border: "1.5px solid ".concat(selectedPayment === "COD" ? "var(--main-600)" : "#e8e8e8"),
                                                        background: selectedPayment === "COD" ? "rgba(41,158,96,0.04)" : "#fff",
                                                        cursor: "pointer"
                                                    },
                                                    htmlFor: "COD",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                            type: "radio",
                                                            name: "payment",
                                                            id: "COD",
                                                            checked: selectedPayment === "COD",
                                                            onChange: ()=>setSelectedPayment("COD"),
                                                            style: {
                                                                accentColor: "var(--main-600)",
                                                                width: "16px",
                                                                height: "16px"
                                                            }
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/Checkout.jsx",
                                                            lineNumber: 959,
                                                            columnNumber: 21
                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "d-flex align-items-center justify-content-center rounded-8",
                                                            style: {
                                                                width: "36px",
                                                                height: "36px",
                                                                background: "rgba(41,158,96,0.1)",
                                                                flexShrink: 0
                                                            },
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                                className: "ph ph-money",
                                                                style: {
                                                                    fontSize: "18px",
                                                                    color: "var(--main-600)"
                                                                }
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/Checkout.jsx",
                                                                lineNumber: 976,
                                                                columnNumber: 23
                                                            }, ("TURBOPACK compile-time value", void 0))
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/Checkout.jsx",
                                                            lineNumber: 967,
                                                            columnNumber: 21
                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "fw-semibold d-block",
                                                                    style: {
                                                                        fontSize: "14px"
                                                                    },
                                                                    children: "Cash on Delivery"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/Checkout.jsx",
                                                                    lineNumber: 982,
                                                                    columnNumber: 23
                                                                }, ("TURBOPACK compile-time value", void 0)),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "text-gray-400",
                                                                    style: {
                                                                        fontSize: "12px"
                                                                    },
                                                                    children: "Pay when you receive"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/Checkout.jsx",
                                                                    lineNumber: 988,
                                                                    columnNumber: 23
                                                                }, ("TURBOPACK compile-time value", void 0))
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/Checkout.jsx",
                                                            lineNumber: 981,
                                                            columnNumber: 21
                                                        }, ("TURBOPACK compile-time value", void 0))
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/Checkout.jsx",
                                                    lineNumber: 947,
                                                    columnNumber: 19
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                    className: "d-flex align-items-center gap-12 p-14 rounded-10",
                                                    style: {
                                                        border: "1.5px solid ".concat(selectedPayment === "payment2" ? "var(--main-600)" : "#e8e8e8"),
                                                        background: selectedPayment === "payment2" ? "rgba(41,158,96,0.04)" : "#fff",
                                                        cursor: "pointer"
                                                    },
                                                    htmlFor: "payment2",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                            type: "radio",
                                                            name: "payment",
                                                            id: "payment2",
                                                            checked: selectedPayment === "payment2",
                                                            onChange: ()=>setSelectedPayment("payment2"),
                                                            style: {
                                                                accentColor: "var(--main-600)",
                                                                width: "16px",
                                                                height: "16px"
                                                            }
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/Checkout.jsx",
                                                            lineNumber: 1010,
                                                            columnNumber: 21
                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "d-flex align-items-center justify-content-center rounded-8",
                                                            style: {
                                                                width: "36px",
                                                                height: "36px",
                                                                background: "rgba(41,158,96,0.1)",
                                                                flexShrink: 0
                                                            },
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                                className: "ph ph-credit-card",
                                                                style: {
                                                                    fontSize: "18px",
                                                                    color: "var(--main-600)"
                                                                }
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/Checkout.jsx",
                                                                lineNumber: 1027,
                                                                columnNumber: 23
                                                            }, ("TURBOPACK compile-time value", void 0))
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/Checkout.jsx",
                                                            lineNumber: 1018,
                                                            columnNumber: 21
                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "fw-semibold d-block",
                                                                    style: {
                                                                        fontSize: "14px"
                                                                    },
                                                                    children: "Online Payment"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/Checkout.jsx",
                                                                    lineNumber: 1033,
                                                                    columnNumber: 23
                                                                }, ("TURBOPACK compile-time value", void 0)),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "text-gray-400",
                                                                    style: {
                                                                        fontSize: "12px"
                                                                    },
                                                                    children: "Bkash / Nagad / Card via SSLCommerz"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/Checkout.jsx",
                                                                    lineNumber: 1039,
                                                                    columnNumber: 23
                                                                }, ("TURBOPACK compile-time value", void 0))
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/Checkout.jsx",
                                                            lineNumber: 1032,
                                                            columnNumber: 21
                                                        }, ("TURBOPACK compile-time value", void 0))
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/Checkout.jsx",
                                                    lineNumber: 998,
                                                    columnNumber: 19
                                                }, ("TURBOPACK compile-time value", void 0))
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/Checkout.jsx",
                                            lineNumber: 938,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "submit",
                                            disabled: isSubmitting || loading,
                                            className: "w-100 d-flex align-items-center justify-content-center gap-8 rounded-12 py-16 fw-semibold border-0",
                                            style: {
                                                background: isSubmitting || loading ? "#8bc4a3" : "var(--main-600)",
                                                color: "#fff",
                                                fontSize: "16px",
                                                boxShadow: "0 4px 16px rgba(41,158,96,0.3)",
                                                cursor: isSubmitting || loading ? "not-allowed" : "pointer"
                                            },
                                            children: isSubmitting ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "spinner-border spinner-border-sm",
                                                        role: "status"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/Checkout.jsx",
                                                        lineNumber: 1066,
                                                        columnNumber: 23
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    "Processing..."
                                                ]
                                            }, void 0, true) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                        className: "ph ph-lock-simple",
                                                        style: {
                                                            fontSize: "18px"
                                                        }
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/Checkout.jsx",
                                                        lineNumber: 1074,
                                                        columnNumber: 23
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    "Place Order — ৳",
                                                    total.toFixed(2)
                                                ]
                                            }, void 0, true)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/Checkout.jsx",
                                            lineNumber: 1050,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "d-flex align-items-center justify-content-center gap-8 mt-14",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                    className: "ph ph-shield-check",
                                                    style: {
                                                        fontSize: "14px",
                                                        color: "var(--main-600)"
                                                    }
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/Checkout.jsx",
                                                    lineNumber: 1085,
                                                    columnNumber: 19
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-gray-400",
                                                    style: {
                                                        fontSize: "12px"
                                                    },
                                                    children: "Your payment is secure and encrypted"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/Checkout.jsx",
                                                    lineNumber: 1089,
                                                    columnNumber: 19
                                                }, ("TURBOPACK compile-time value", void 0))
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/Checkout.jsx",
                                            lineNumber: 1084,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "d-flex flex-column gap-10 mt-20 p-14 rounded-10",
                                            style: {
                                                background: "#fafbfc",
                                                border: "1px solid #f0f0f0"
                                            },
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "d-flex align-items-center gap-10",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                            className: "ph ph-truck",
                                                            style: {
                                                                fontSize: "16px",
                                                                color: "var(--main-600)"
                                                            }
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/Checkout.jsx",
                                                            lineNumber: 1106,
                                                            columnNumber: 21
                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            style: {
                                                                fontSize: "13px",
                                                                color: "#3d5248"
                                                            },
                                                            children: "Estimated delivery: 2-5 business days"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/Checkout.jsx",
                                                            lineNumber: 1110,
                                                            columnNumber: 21
                                                        }, ("TURBOPACK compile-time value", void 0))
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/Checkout.jsx",
                                                    lineNumber: 1105,
                                                    columnNumber: 19
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "d-flex align-items-center gap-10",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                            className: "ph ph-arrow-counter-clockwise",
                                                            style: {
                                                                fontSize: "16px",
                                                                color: "var(--main-600)"
                                                            }
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/Checkout.jsx",
                                                            lineNumber: 1115,
                                                            columnNumber: 21
                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            style: {
                                                                fontSize: "13px",
                                                                color: "#3d5248"
                                                            },
                                                            children: "Easy returns within 7 days"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/Checkout.jsx",
                                                            lineNumber: 1119,
                                                            columnNumber: 21
                                                        }, ("TURBOPACK compile-time value", void 0))
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/Checkout.jsx",
                                                    lineNumber: 1114,
                                                    columnNumber: 19
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "d-flex align-items-center gap-10",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                            className: "ph ph-phone",
                                                            style: {
                                                                fontSize: "16px",
                                                                color: "var(--main-600)"
                                                            }
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/Checkout.jsx",
                                                            lineNumber: 1124,
                                                            columnNumber: 21
                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            style: {
                                                                fontSize: "13px",
                                                                color: "#3d5248"
                                                            },
                                                            children: "24/7 customer support"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/Checkout.jsx",
                                                            lineNumber: 1128,
                                                            columnNumber: 21
                                                        }, ("TURBOPACK compile-time value", void 0))
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/Checkout.jsx",
                                                    lineNumber: 1123,
                                                    columnNumber: 19
                                                }, ("TURBOPACK compile-time value", void 0))
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/Checkout.jsx",
                                            lineNumber: 1098,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/Checkout.jsx",
                                    lineNumber: 794,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0))
                            }, void 0, false, {
                                fileName: "[project]/src/components/Checkout.jsx",
                                lineNumber: 793,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/Checkout.jsx",
                        lineNumber: 466,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0))
                }, void 0, false, {
                    fileName: "[project]/src/components/Checkout.jsx",
                    lineNumber: 465,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0))
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/Checkout.jsx",
            lineNumber: 418,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/src/components/Checkout.jsx",
        lineNumber: 417,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_s(Checkout, "gf6rpKsqElhPl9V3feD85LKo9C8=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$CartContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCart"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$AuthContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAuth"]
    ];
});
_c1 = Checkout;
const __TURBOPACK__default__export__ = Checkout;
var _c, _c1;
__turbopack_context__.k.register(_c, "Field");
__turbopack_context__.k.register(_c1, "Checkout");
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

//# sourceMappingURL=src_6fbc8102._.js.map