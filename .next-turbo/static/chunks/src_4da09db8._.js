(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/helper/BootstrapInit.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>BootstrapInit
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$shared$2f$lib$2f$app$2d$dynamic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/shared/lib/app-dynamic.js [app-client] (ecmascript)");
;
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
// Lazy-load ScrollToTop — it's not critical for initial render
const ScrollToTop = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$shared$2f$lib$2f$app$2d$dynamic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(()=>__turbopack_context__.A("[project]/node_modules/react-scroll-to-top/dist/index.js [app-client] (ecmascript, next/dynamic entry, async loader)"), {
    loadableGenerated: {
        modules: [
            "[project]/node_modules/react-scroll-to-top/dist/index.js [app-client] (ecmascript, next/dynamic entry)"
        ]
    },
    ssr: false
});
_c = ScrollToTop;
function BootstrapInit() {
    _s();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "BootstrapInit.useEffect": ()=>{
            if ("TURBOPACK compile-time truthy", 1) {
                // Defer heavy JS loading until after initial paint
                const timer = setTimeout({
                    "BootstrapInit.useEffect.timer": ()=>{
                        __turbopack_context__.r("[project]/node_modules/bootstrap/dist/js/bootstrap.bundle.min.js [app-client] (ecmascript)");
                        __turbopack_context__.r("[project]/node_modules/select2/dist/js/select2.min.js [app-client] (ecmascript)");
                    }
                }["BootstrapInit.useEffect.timer"], 200);
                return ({
                    "BootstrapInit.useEffect": ()=>clearTimeout(timer)
                })["BootstrapInit.useEffect"];
            }
        }
    }["BootstrapInit.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ScrollToTop, {
        smooth: true,
        color: "#B94BF0"
    }, void 0, false, {
        fileName: "[project]/src/helper/BootstrapInit.js",
        lineNumber: 20,
        columnNumber: 10
    }, this);
}
_s(BootstrapInit, "OD7bBpZva5O2jO+Puf00hKivP7c=");
_c1 = BootstrapInit;
var _c, _c1;
__turbopack_context__.k.register(_c, "ScrollToTop");
__turbopack_context__.k.register(_c1, "BootstrapInit");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/helper/RouteScrollToTop.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
"use client";
;
;
const RouteScrollToTop = ()=>{
    _s();
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"])();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "RouteScrollToTop.useEffect": ()=>{
            window.scrollTo(0, 0);
        }
    }["RouteScrollToTop.useEffect"], [
        pathname
    ]);
    return null;
};
_s(RouteScrollToTop, "V/ldUoOTYUs0Cb2F6bbxKSn7KxI=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"]
    ];
});
_c = RouteScrollToTop;
const __TURBOPACK__default__export__ = RouteScrollToTop;
var _c;
__turbopack_context__.k.register(_c, "RouteScrollToTop");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/helper/PhosphorIconInit.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>PhosphorIconInit
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
'use client';
;
// Phosphor icon CSS weights to load
const WEIGHTS = [
    "regular",
    "bold",
    "fill"
];
function PhosphorIconInit() {
    _s();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "PhosphorIconInit.useEffect": ()=>{
            const head = document.head;
            if (!head) return;
            // Delay loading icon CSS until after main content is interactive
            const timer = setTimeout({
                "PhosphorIconInit.useEffect.timer": ()=>{
                    for (const weight of WEIGHTS){
                        const id = "phosphor-".concat(weight, "-css");
                        if (document.getElementById(id)) continue;
                        const link = document.createElement("link");
                        link.id = id;
                        link.rel = "stylesheet";
                        link.type = "text/css";
                        // Load from local node_modules via Next.js bundling instead of unpkg CDN
                        link.href = "https://unpkg.com/@phosphor-icons/web@2.1.1/src/".concat(weight, "/style.css");
                        link.media = "print"; // Load non-blocking
                        link.onload = ({
                            "PhosphorIconInit.useEffect.timer": function() {
                                this.media = "all";
                            }
                        })["PhosphorIconInit.useEffect.timer"]; // Swap when ready
                        head.appendChild(link);
                    }
                }
            }["PhosphorIconInit.useEffect.timer"], 100);
            return ({
                "PhosphorIconInit.useEffect": ()=>clearTimeout(timer)
            })["PhosphorIconInit.useEffect"];
        }
    }["PhosphorIconInit.useEffect"], []);
    return null;
}
_s(PhosphorIconInit, "OD7bBpZva5O2jO+Puf00hKivP7c=");
_c = PhosphorIconInit;
var _c;
__turbopack_context__.k.register(_c, "PhosphorIconInit");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/api-origin.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "API_ORIGIN",
    ()=>API_ORIGIN,
    "API_V1_ORIGIN",
    ()=>API_V1_ORIGIN
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
const localOrigin = ("TURBOPACK compile-time value", "http://localhost:8000") || ("TURBOPACK compile-time value", "https://api.hetdcl.com") || "http://localhost:8000";
const API_ORIGIN = ("TURBOPACK compile-time falsy", 0) ? "TURBOPACK unreachable" : localOrigin;
const API_V1_ORIGIN = "".concat(API_ORIGIN, "/api/v1.0");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/context/NavFooterProvider.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "NavFooterContext",
    ()=>NavFooterContext,
    "default",
    ()=>NavFooterProvider
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2d$origin$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/api-origin.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
const NavFooterContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])(null);
function NavFooterProvider(param) {
    let { initialData = null, children } = param;
    _s();
    var _initialData_owner_info;
    const [ownerInfo, setOwnerInfo] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])((_initialData_owner_info = initialData === null || initialData === void 0 ? void 0 : initialData.owner_info) !== null && _initialData_owner_info !== void 0 ? _initialData_owner_info : null);
    var _initialData_categories;
    const [categories, setCategories] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])((_initialData_categories = initialData === null || initialData === void 0 ? void 0 : initialData.categories) !== null && _initialData_categories !== void 0 ? _initialData_categories : []);
    var _initialData_exclusive_categories;
    const [exclusiveCategories, setExclusiveCategories] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])((_initialData_exclusive_categories = initialData === null || initialData === void 0 ? void 0 : initialData.exclusive_categories) !== null && _initialData_exclusive_categories !== void 0 ? _initialData_exclusive_categories : []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "NavFooterProvider.useEffect": ()=>{
            var _initialData_owner_info;
            setOwnerInfo((_initialData_owner_info = initialData === null || initialData === void 0 ? void 0 : initialData.owner_info) !== null && _initialData_owner_info !== void 0 ? _initialData_owner_info : null);
            var _initialData_categories;
            setCategories((_initialData_categories = initialData === null || initialData === void 0 ? void 0 : initialData.categories) !== null && _initialData_categories !== void 0 ? _initialData_categories : []);
            var _initialData_exclusive_categories;
            setExclusiveCategories((_initialData_exclusive_categories = initialData === null || initialData === void 0 ? void 0 : initialData.exclusive_categories) !== null && _initialData_exclusive_categories !== void 0 ? _initialData_exclusive_categories : []);
        }
    }["NavFooterProvider.useEffect"], [
        initialData
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "NavFooterProvider.useEffect": ()=>{
            // Vercel/serverless responses can occasionally miss shared nav data during SSR.
            // Re-fetch missing pieces on the client so sidebar/header can still recover.
            if (categories.length > 0 && exclusiveCategories.length > 0) return;
            let isMounted = true;
            const API_BASE_URL = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2d$origin$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["API_ORIGIN"];
            const API_BASE = "".concat(API_BASE_URL, "/api/v1.0");
            const loadFallbackData = {
                "NavFooterProvider.useEffect.loadFallbackData": async ()=>{
                    try {
                        const requests = [];
                        if (categories.length === 0) {
                            requests.push(fetch("".concat(API_BASE, "/base/navbar-data/"), {
                                cache: "no-store"
                            }).then({
                                "NavFooterProvider.useEffect.loadFallbackData": (res)=>res.ok ? res.json() : null
                            }["NavFooterProvider.useEffect.loadFallbackData"]).then({
                                "NavFooterProvider.useEffect.loadFallbackData": (json)=>{
                                    if (!isMounted || !json) return;
                                    var _json_data;
                                    const payload = (_json_data = json === null || json === void 0 ? void 0 : json.data) !== null && _json_data !== void 0 ? _json_data : json;
                                    const nextCategories = Array.isArray(payload === null || payload === void 0 ? void 0 : payload.categories) ? payload.categories : [];
                                    if (nextCategories.length > 0) {
                                        setCategories(nextCategories);
                                    }
                                    if (payload === null || payload === void 0 ? void 0 : payload.owner_info) {
                                        setOwnerInfo(payload.owner_info);
                                    }
                                }
                            }["NavFooterProvider.useEffect.loadFallbackData"]));
                        }
                        if (exclusiveCategories.length === 0) {
                            requests.push(fetch("".concat(API_BASE, "/customers/exclusive/categories/"), {
                                cache: "no-store"
                            }).then({
                                "NavFooterProvider.useEffect.loadFallbackData": (res)=>res.ok ? res.json() : null
                            }["NavFooterProvider.useEffect.loadFallbackData"]).then({
                                "NavFooterProvider.useEffect.loadFallbackData": (json)=>{
                                    if (!isMounted || !json) return;
                                    const nextExclusive = Array.isArray(json === null || json === void 0 ? void 0 : json.data) ? json.data : Array.isArray(json) ? json : [];
                                    if (nextExclusive.length > 0) {
                                        setExclusiveCategories(nextExclusive);
                                    }
                                }
                            }["NavFooterProvider.useEffect.loadFallbackData"]));
                        }
                        await Promise.allSettled(requests);
                    } catch (e) {
                    // Keep the existing UI if fallback fetches fail.
                    }
                }
            }["NavFooterProvider.useEffect.loadFallbackData"];
            loadFallbackData();
            return ({
                "NavFooterProvider.useEffect": ()=>{
                    isMounted = false;
                }
            })["NavFooterProvider.useEffect"];
        }
    }["NavFooterProvider.useEffect"], [
        categories.length,
        exclusiveCategories.length
    ]);
    const value = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "NavFooterProvider.useMemo[value]": ()=>({
                ownerInfo,
                categories,
                exclusiveCategories
            })
    }["NavFooterProvider.useMemo[value]"], [
        ownerInfo,
        categories,
        exclusiveCategories
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(NavFooterContext.Provider, {
        value: value,
        children: children
    }, void 0, false, {
        fileName: "[project]/src/context/NavFooterProvider.jsx",
        lineNumber: 89,
        columnNumber: 9
    }, this);
}
_s(NavFooterProvider, "rh+vEwiKXjUAkc87yb9O3Wdv/us=");
_c = NavFooterProvider;
var _c;
__turbopack_context__.k.register(_c, "NavFooterProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/context/CartContext.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CartProvider",
    ()=>CartProvider,
    "useCart",
    ()=>useCart
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2d$origin$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/api-origin.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
;
const CartContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])();
const API_BASE_URL = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2d$origin$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["API_ORIGIN"];
const CartProvider = (param)=>{
    let { children } = param;
    _s();
    const [cartItems, setCartItems] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [dropshippingItems, setDropshippingItems] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [cartId, setCartId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [isSidebarOpen, setIsSidebarOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [deliveryZone, setDeliveryZone] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("IN");
    const openSidebar = ()=>setIsSidebarOpen(true);
    const closeSidebar = ()=>setIsSidebarOpen(false);
    const toggleSidebar = ()=>setIsSidebarOpen((prev)=>!prev);
    // Initialize cart ID from localStorage
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CartProvider.useEffect": ()=>{
            const savedCartId = localStorage.getItem("cart_id");
            if (savedCartId) {
                setCartId(savedCartId);
            }
        }
    }["CartProvider.useEffect"], []);
    // Create a new cart
    const createCart = async ()=>{
        try {
            const response = await fetch("".concat(API_BASE_URL, "/api/v1.0/customers/carts/"), {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                }
            });
            const result = await response.json();
            if (result.success && result.data) {
                const newCartId = result.data.id;
                setCartId(newCartId);
                localStorage.setItem("cart_id", newCartId);
                return newCartId;
            }
            throw new Error("Failed to create cart");
        } catch (err) {
            console.error("Error creating cart:", err);
            setError(err.message);
            return null;
        }
    };
    // Fetch cart items (regular + dropshipping)
    const fetchCartItems = async function() {
        let currentCartId = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : cartId;
        if (!currentCartId) {
            setCartItems([]);
            setDropshippingItems([]);
            return;
        }
        setLoading(true);
        setError(null);
        try {
            // Fetch items, cart details, and products in parallel
            const [itemsResponse, cartResponse, productsResponse] = await Promise.all([
                fetch("".concat(API_BASE_URL, "/api/v1.0/customers/carts/").concat(currentCartId, "/items/")),
                fetch("".concat(API_BASE_URL, "/api/v1.0/customers/carts/").concat(currentCartId, "/")),
                fetch("".concat(API_BASE_URL, "/api/v1.0/customers/products/?page_size=500"))
            ]);
            const itemsResult = await itemsResponse.json();
            if (!itemsResponse.ok) {
                var _itemsResult_details;
                const action = (_itemsResult_details = itemsResult.details) === null || _itemsResult_details === void 0 ? void 0 : _itemsResult_details.action;
                if (itemsResponse.status === 404 || itemsResponse.status === 400 || action === 'create_new_cart') {
                    localStorage.removeItem("cart_id");
                    setCartId(null);
                    setCartItems([]);
                    setDropshippingItems([]);
                    return;
                }
                throw new Error(itemsResult.message || "Failed to fetch cart items");
            }
            // Build variant_id → product map from products API
            let variantProductMap = {};
            let productNameMap = {};
            let productIdMap = {};
            if (productsResponse.ok) {
                var _productsResult_data;
                const productsResult = await productsResponse.json();
                const products = ((_productsResult_data = productsResult.data) === null || _productsResult_data === void 0 ? void 0 : _productsResult_data.results) || productsResult.results || [];
                for (const p of products){
                    var _p_images, _p_images1, _p_default_variant;
                    const featureImg = ((_p_images = p.images) === null || _p_images === void 0 ? void 0 : _p_images.find((img)=>img.is_feature)) || ((_p_images1 = p.images) === null || _p_images1 === void 0 ? void 0 : _p_images1[0]);
                    const productInfo = {
                        id: p.id,
                        name: p.name || "",
                        slug: p.slug || "",
                        image: (featureImg === null || featureImg === void 0 ? void 0 : featureImg.image) || null
                    };
                    // Map by product id for direct lookup
                    if (p.id) {
                        productIdMap[p.id] = productInfo;
                    }
                    // Map each variant id to this product (from detail API's variants array)
                    if (p.variants && Array.isArray(p.variants)) {
                        for (const v of p.variants){
                            variantProductMap[v.id] = productInfo;
                        }
                    }
                    // Map default_variant id
                    if ((_p_default_variant = p.default_variant) === null || _p_default_variant === void 0 ? void 0 : _p_default_variant.id) {
                        variantProductMap[p.default_variant.id] = productInfo;
                    }
                    // Map by product name for fallback matching
                    if (p.name) {
                        productNameMap[p.name.toLowerCase()] = productInfo;
                    }
                }
            }
            // Parse cart items and enrich with product data
            let items = [];
            if (itemsResult.success && Array.isArray(itemsResult.data)) {
                items = itemsResult.data;
            } else if (Array.isArray(itemsResult.data)) {
                items = itemsResult.data;
            } else if (Array.isArray(itemsResult)) {
                items = itemsResult;
            }
            // Enrich each cart item with product info and fallback image
            const enrichedItems = items.map((item)=>{
                var _item_variant, _item_product, _item_variant1;
                const variantId = (_item_variant = item.variant) === null || _item_variant === void 0 ? void 0 : _item_variant.id;
                let productInfo = variantProductMap[variantId];
                // Fallback: look up by product id
                if (!productInfo && ((_item_product = item.product) === null || _item_product === void 0 ? void 0 : _item_product.id)) {
                    productInfo = productIdMap[item.product.id];
                }
                // Fallback: try matching by variant name (variant name often contains product name)
                if (!productInfo && ((_item_variant1 = item.variant) === null || _item_variant1 === void 0 ? void 0 : _item_variant1.name)) {
                    const variantName = item.variant.name.toLowerCase();
                    for (const [pName, pInfo] of Object.entries(productNameMap)){
                        if (variantName.includes(pName) || pName.includes(variantName)) {
                            productInfo = pInfo;
                            break;
                        }
                    }
                }
                const enriched = {
                    ...item
                };
                // Add or fill missing product info
                if (!enriched.product && productInfo) {
                    enriched.product = {
                        id: productInfo.id,
                        name: productInfo.name,
                        slug: productInfo.slug
                    };
                } else if (enriched.product && productInfo) {
                    if (!enriched.product.id) enriched.product = {
                        ...enriched.product,
                        id: productInfo.id
                    };
                    if (!enriched.product.name) enriched.product = {
                        ...enriched.product,
                        name: productInfo.name
                    };
                    if (!enriched.product.slug) enriched.product = {
                        ...enriched.product,
                        slug: productInfo.slug
                    };
                }
                // If variant has no image, use product feature image
                if (enriched.variant && !enriched.variant.image && (productInfo === null || productInfo === void 0 ? void 0 : productInfo.image)) {
                    enriched.variant = {
                        ...enriched.variant,
                        image: productInfo.image
                    };
                }
                return enriched;
            });
            setCartItems(enrichedItems);
            // Process cart response for dropshipping items
            if (cartResponse.ok) {
                var _cartResult_data;
                const cartResult = await cartResponse.json();
                const ds = cartResult.dropshipping_items || ((_cartResult_data = cartResult.data) === null || _cartResult_data === void 0 ? void 0 : _cartResult_data.dropshipping_items) || [];
                setDropshippingItems(Array.isArray(ds) ? ds : []);
            }
        } catch (err) {
            console.error("Error fetching cart:", err);
            setError(err.message);
            setCartItems([]);
            setDropshippingItems([]);
        } finally{
            setLoading(false);
        }
    };
    // Add item to cart (or update quantity)
    const addToCart = async function(variantId) {
        let quantity = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 1, retryCount = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : 0;
        setLoading(true);
        setError(null);
        try {
            let currentCartId = cartId;
            // Create cart if doesn't exist
            if (!currentCartId) {
                currentCartId = await createCart();
                if (!currentCartId) {
                    throw new Error("Failed to create cart");
                }
            }
            const response = await fetch("".concat(API_BASE_URL, "/api/v1.0/customers/carts/").concat(currentCartId, "/items/"), {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    variant_id: variantId,
                    quantity: quantity
                })
            });
            const result = await response.json();
            // Handle invalid cart ID error
            if (!response.ok) {
                var _result_details, _result_details1, _result_details2;
                // Check if it's an invalid cart ID error
                const errorMessage = result.message || ((_result_details = result.details) === null || _result_details === void 0 ? void 0 : _result_details[0]) || ((_result_details1 = result.details) === null || _result_details1 === void 0 ? void 0 : _result_details1.error) || result.error || "";
                const action = (_result_details2 = result.details) === null || _result_details2 === void 0 ? void 0 : _result_details2.action;
                // Check for invalid cart ID (malformed UUID or non-existent cart)
                if ((errorMessage.includes("Invalid cart ID") || errorMessage.includes("Invalid cart") || action === 'create_new_cart') && retryCount < 1) {
                    // Clear old cart ID
                    localStorage.removeItem("cart_id");
                    setCartId(null);
                    // Create new cart and retry once
                    const newCartId = await createCart();
                    if (newCartId) {
                        setLoading(false);
                        return addToCart(variantId, quantity, retryCount + 1);
                    }
                }
                throw new Error(errorMessage || "Failed to add item to cart");
            }
            // Check if backend created a new cart (auto-recovery)
            if (result.new_cart_id) {
                setCartId(result.new_cart_id);
                localStorage.setItem("cart_id", result.new_cart_id);
            }
            if (result.success && Array.isArray(result.data)) {
                // Refresh cart to get enriched items with product images
                await fetchCartItems(currentCartId);
                return {
                    success: true,
                    data: result.data
                };
            } else if (Array.isArray(result)) {
                await fetchCartItems(currentCartId);
                return {
                    success: true,
                    data: result
                };
            }
            return {
                success: true
            };
        } catch (err) {
            console.error("Error adding to cart:", err);
            setError(err.message);
            return {
                success: false,
                error: err.message
            };
        } finally{
            setLoading(false);
        }
    };
    // Update item quantity
    const updateQuantity = async (itemId, newQuantity)=>{
        if (!cartId) return;
        const quantity = Math.max(1, parseInt(newQuantity, 10) || 1);
        setLoading(true);
        setError(null);
        try {
            const response = await fetch("".concat(API_BASE_URL, "/api/v1.0/customers/carts/").concat(cartId, "/items/").concat(itemId, "/"), {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    quantity
                })
            });
            if (!response.ok) {
                // Handle invalid cart
                if (response.status === 404 || response.status === 400) {
                    localStorage.removeItem("cart_id");
                    setCartId(null);
                    setCartItems([]);
                    return;
                }
                throw new Error("Failed to update quantity");
            }
            await fetchCartItems();
        } catch (err) {
            console.error("Error updating quantity:", err);
            setError(err.message);
        } finally{
            setLoading(false);
        }
    };
    // Remove item from cart
    const removeFromCart = async (itemId)=>{
        if (!cartId) return;
        setLoading(true);
        setError(null);
        try {
            const response = await fetch("".concat(API_BASE_URL, "/api/v1.0/customers/carts/").concat(cartId, "/items/").concat(itemId, "/"), {
                method: "DELETE"
            });
            if (!response.ok) {
                // Handle invalid cart
                if (response.status === 404 || response.status === 400) {
                    localStorage.removeItem("cart_id");
                    setCartId(null);
                    setCartItems([]);
                    return;
                }
                throw new Error("Failed to remove item");
            }
            await fetchCartItems();
        } catch (err) {
            console.error("Error removing item:", err);
            setError(err.message);
        } finally{
            setLoading(false);
        }
    };
    // Add a Droploo exclusive product to the cart
    const addDropshippingToCart = async (param)=>{
        let { productId, droplooImageId, size, color, unitPrice, quantity = 1 } = param;
        setLoading(true);
        setError(null);
        try {
            var _result_data;
            let currentCartId = cartId;
            if (!currentCartId) {
                currentCartId = await createCart();
                if (!currentCartId) throw new Error("Failed to create cart");
            }
            const response = await fetch("".concat(API_BASE_URL, "/api/v1.0/customers/carts/").concat(currentCartId, "/add-dropshipping/"), {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    product_id: productId,
                    droploo_image_id: droplooImageId,
                    size,
                    color,
                    unit_price: unitPrice,
                    quantity
                })
            });
            const result = await response.json();
            if (!response.ok) throw new Error(result.error || "Failed to add exclusive item to cart");
            const ds = ((_result_data = result.data) === null || _result_data === void 0 ? void 0 : _result_data.dropshipping_items) || [];
            setDropshippingItems(Array.isArray(ds) ? ds : []);
            return {
                success: true
            };
        } catch (err) {
            console.error("Error adding exclusive item to cart:", err);
            setError(err.message);
            return {
                success: false,
                error: err.message
            };
        } finally{
            setLoading(false);
        }
    };
    // Remove a Droploo exclusive item from the cart
    const removeDropshippingFromCart = async (itemId)=>{
        if (!cartId) return;
        setLoading(true);
        try {
            const response = await fetch("".concat(API_BASE_URL, "/api/v1.0/customers/carts/").concat(cartId, "/remove-dropshipping/").concat(itemId, "/"), {
                method: "DELETE"
            });
            if (response.ok) {
                var _result_data;
                const result = await response.json();
                const ds = ((_result_data = result.data) === null || _result_data === void 0 ? void 0 : _result_data.dropshipping_items) || [];
                setDropshippingItems(Array.isArray(ds) ? ds : []);
            }
        } catch (err) {
            console.error("Error removing exclusive item:", err);
        } finally{
            setLoading(false);
        }
    };
    // Clear entire cart
    const clearCart = ()=>{
        setCartItems([]);
        setDropshippingItems([]);
        setCartId(null);
        localStorage.removeItem("cart_id");
    };
    // Refresh cart
    const refreshCart = ()=>{
        if (cartId) {
            fetchCartItems();
        }
    };
    // Load cart on mount
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CartProvider.useEffect": ()=>{
            if (cartId) {
                fetchCartItems();
            }
        }
    }["CartProvider.useEffect"], [
        cartId
    ]);
    const cartCount = cartItems.reduce((sum, item)=>sum + (item.quantity || 0), 0) + dropshippingItems.reduce((sum, item)=>sum + (item.quantity || 0), 0);
    // Checkout function with full customer info sync (authenticated + guest)
    const checkout = async function(cartId, paymentMethod, area, shippingAddress) {
        let guestData = arguments.length > 4 && arguments[4] !== void 0 ? arguments[4] : null, deliveryMethod = arguments.length > 5 && arguments[5] !== void 0 ? arguments[5] : null;
        setLoading(true);
        setError(null);
        try {
            const token = localStorage.getItem("access_token") || localStorage.getItem("access");
            const headers = {
                "Content-Type": "application/json"
            };
            // Keep local google_profile synced with checkout customer details
            if (guestData) {
                try {
                    const rawGp = localStorage.getItem("google_profile");
                    if (rawGp) {
                        const gp = JSON.parse(rawGp);
                        localStorage.setItem("google_profile", JSON.stringify({
                            ...gp,
                            name: guestData.name || gp.name || "",
                            email: guestData.email || gp.email || "",
                            phone: guestData.phone || gp.phone || "",
                            shipping_address: shippingAddress || gp.shipping_address || ""
                        }));
                    }
                } catch (e) {
                /* ignore */ }
            }
            if (token) {
                headers["Authorization"] = "JWT ".concat(token);
                // Sync customer name, email, phone & shipping_address to backend profile BEFORE creating order
                // because backend links order.customer = Customer(user=request.user) for authenticated orders
                if (guestData) {
                    try {
                        await fetch("".concat(API_BASE_URL, "/auth/users/me/"), {
                            method: "PATCH",
                            headers: {
                                "Content-Type": "application/json",
                                Authorization: "JWT ".concat(token)
                            },
                            body: JSON.stringify({
                                customer: {
                                    name: (guestData.name || "").trim().slice(0, 20),
                                    email: (guestData.email || "").trim(),
                                    phone: (guestData.phone || "").trim(),
                                    shipping_address: shippingAddress
                                }
                            })
                        });
                    } catch (syncErr) {
                        console.warn("Could not sync customer profile before order:", syncErr);
                    }
                }
            }
            const requestBody = {
                cart_id: cartId,
                payment_method: paymentMethod,
                area: area,
                shipping_address: shippingAddress
            };
            if (deliveryMethod) {
                requestBody.delivery_method = deliveryMethod;
            }
            if (guestData) {
                requestBody.name = (guestData.name || "").trim();
                requestBody.email = (guestData.email || "").trim();
                requestBody.phone = (guestData.phone || "").trim();
            }
            let response = await fetch("".concat(API_BASE_URL, "/api/v1.0/customers/orders/"), {
                method: "POST",
                headers,
                body: JSON.stringify(requestBody)
            });
            // If token was invalid/expired, fallback to guest order creation so name, phone, email & address still go through
            if ((response.status === 401 || response.status === 403) && token && guestData) {
                const guestHeaders = {
                    "Content-Type": "application/json"
                };
                response = await fetch("".concat(API_BASE_URL, "/api/v1.0/customers/orders/"), {
                    method: "POST",
                    headers: guestHeaders,
                    body: JSON.stringify(requestBody)
                });
            }
            const result = await response.json();
            if (!response.ok) {
                throw new Error(result.message || result.error || "Checkout failed");
            }
            // Clear cart on success
            clearCart();
            // If online payment, return gateway URL
            if (paymentMethod === "OP" && result.GatewayPageURL) {
                return {
                    success: true,
                    paymentGatewayUrl: result.GatewayPageURL
                };
            }
            // For COD, return success
            return {
                success: true,
                order: result
            };
        } catch (err) {
            console.error("Checkout error:", err);
            setError(err.message);
            return {
                success: false,
                error: err.message
            };
        } finally{
            setLoading(false);
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(CartContext.Provider, {
        value: {
            cartItems,
            dropshippingItems,
            cartId,
            cartCount,
            loading,
            error,
            addToCart,
            updateQuantity,
            removeFromCart,
            addDropshippingToCart,
            removeDropshippingFromCart,
            clearCart,
            refreshCart,
            fetchCartItems,
            checkout,
            isSidebarOpen,
            openSidebar,
            closeSidebar,
            toggleSidebar,
            deliveryZone,
            setDeliveryZone
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/src/context/CartContext.jsx",
        lineNumber: 573,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_s(CartProvider, "xhcW/fR3A5a46AGB2Dk6hm+qQhc=");
_c = CartProvider;
const useCart = ()=>{
    _s1();
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(CartContext);
    if (!context) {
        throw new Error("useCart must be used within a CartProvider");
    }
    return context;
};
_s1(useCart, "b9L3QQ+jgeyIrH0NfHrJ8nn7VMU=");
var _c;
__turbopack_context__.k.register(_c, "CartProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/context/AuthContext.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AuthProvider",
    ()=>AuthProvider,
    "useAuth",
    ()=>useAuth
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-hot-toast/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2d$origin$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/api-origin.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
;
;
;
const AuthContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])();
const API_BASE_URL = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2d$origin$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["API_ORIGIN"];
function decodeGoogleJwt(token) {
    try {
        const base64Url = token.split('.')[1];
        const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
        const jsonPayload = decodeURIComponent(atob(base64).split('').map((c)=>'%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2)).join(''));
        return JSON.parse(jsonPayload);
    } catch (e) {
        return null;
    }
}
function getStoredGoogleProfile() {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    try {
        const raw = localStorage.getItem('google_profile');
        return raw ? JSON.parse(raw) : null;
    } catch (e) {
        return null;
    }
}
function mergeUserWithGoogleProfile(userData) {
    const gp = getStoredGoogleProfile();
    if (!userData && !gp) return null;
    const base = userData || {};
    const customer = base.customer || {};
    const fullName = (gp === null || gp === void 0 ? void 0 : gp.name) || (customer === null || customer === void 0 ? void 0 : customer.name) || (base === null || base === void 0 ? void 0 : base.name) || (base === null || base === void 0 ? void 0 : base.username) || '';
    const email = (gp === null || gp === void 0 ? void 0 : gp.email) || (customer === null || customer === void 0 ? void 0 : customer.email) || (base === null || base === void 0 ? void 0 : base.email) || '';
    const picture = (gp === null || gp === void 0 ? void 0 : gp.picture) || (customer === null || customer === void 0 ? void 0 : customer.profile_image) || (base === null || base === void 0 ? void 0 : base.picture) || '';
    return {
        ...base,
        username: base.username || fullName || (email ? email.split('@')[0] : 'User'),
        name: fullName,
        email: email,
        picture: picture,
        customer: {
            ...customer,
            name: fullName || customer.name || '',
            email: email || customer.email || '',
            profile_image: picture || customer.profile_image || '',
            phone: (customer.phone || (gp === null || gp === void 0 ? void 0 : gp.phone) || '').trim(),
            shipping_address: customer.shipping_address || (gp === null || gp === void 0 ? void 0 : gp.shipping_address) || '',
            gender: customer.gender || ''
        }
    };
}
const AuthProvider = (param)=>{
    let { children } = param;
    _s();
    const [user, setUser] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AuthProvider.useEffect": ()=>{
            checkAuth();
        }
    }["AuthProvider.useEffect"], []);
    const checkAuth = async ()=>{
        const token = localStorage.getItem('access_token') || localStorage.getItem('access');
        const gp = getStoredGoogleProfile();
        if (gp && !user) {
            setUser(mergeUserWithGoogleProfile(null));
        }
        if (token) {
            if (!localStorage.getItem('access_token')) {
                localStorage.setItem('access_token', token);
            }
            try {
                const response = await fetch("".concat(API_BASE_URL, "/auth/users/me/"), {
                    headers: {
                        'Authorization': "JWT ".concat(token)
                    }
                });
                if (response.ok) {
                    const resJson = await response.json();
                    var _resJson_data;
                    const userData = (_resJson_data = resJson === null || resJson === void 0 ? void 0 : resJson.data) !== null && _resJson_data !== void 0 ? _resJson_data : resJson;
                    setUser(mergeUserWithGoogleProfile(userData));
                } else if (!gp) {
                    localStorage.removeItem('access_token');
                    localStorage.removeItem('refresh_token');
                    localStorage.removeItem('access');
                    localStorage.removeItem('refresh');
                }
            } catch (error) {
                console.error('Auth check failed:', error);
            }
        }
        setLoading(false);
    };
    const login = async (username, password)=>{
        try {
            var _data_data, _data_data1;
            const response = await fetch("".concat(API_BASE_URL, "/auth/jwt/create/"), {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    username,
                    password
                })
            });
            if (!response.ok) {
                const error = await response.json();
                throw new Error(error.detail || 'Login failed');
            }
            const data = await response.json();
            var _data_data_access;
            const access = (_data_data_access = data === null || data === void 0 ? void 0 : (_data_data = data.data) === null || _data_data === void 0 ? void 0 : _data_data.access) !== null && _data_data_access !== void 0 ? _data_data_access : data === null || data === void 0 ? void 0 : data.access;
            var _data_data_refresh;
            const refresh = (_data_data_refresh = data === null || data === void 0 ? void 0 : (_data_data1 = data.data) === null || _data_data1 === void 0 ? void 0 : _data_data1.refresh) !== null && _data_data_refresh !== void 0 ? _data_data_refresh : data === null || data === void 0 ? void 0 : data.refresh;
            localStorage.removeItem('google_profile');
            if (access) {
                localStorage.setItem('access_token', access);
                localStorage.setItem('access', access);
            }
            if (refresh) {
                localStorage.setItem('refresh_token', refresh);
                localStorage.setItem('refresh', refresh);
            }
            await checkAuth();
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].success('Login successful!');
            router.push('/dashboard');
            return {
                success: true
            };
        } catch (error) {
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].error(error.message);
            return {
                success: false,
                error: error.message
            };
        }
    };
    const googleLogin = async (idToken)=>{
        try {
            const decoded = decodeGoogleJwt(idToken);
            if (!decoded || !decoded.sub) {
                throw new Error('Invalid Google credential');
            }
            const sub = String(decoded.sub);
            const email = decoded.email || '';
            const fullName = decoded.name || [
                decoded.given_name,
                decoded.family_name
            ].filter(Boolean).join(' ') || (email ? email.split('@')[0] : 'Google User');
            const picture = decoded.picture || '';
            // Save Google profile (name, email, picture) and set user state IMMEDIATELY
            const googleProfile = {
                sub,
                name: fullName,
                email,
                picture
            };
            localStorage.setItem('google_profile', JSON.stringify(googleProfile));
            const immediateUser = mergeUserWithGoogleProfile({
                username: fullName,
                name: fullName,
                email,
                picture,
                customer: {
                    name: fullName,
                    email,
                    profile_image: picture,
                    phone: '',
                    shipping_address: ''
                }
            });
            setUser(immediateUser);
            setLoading(false);
            // Immediately redirect to /dashboard so there is zero delay
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].success("Welcome, ".concat(fullName, "!"));
            router.push('/dashboard');
            // Sync with backend in the background to obtain JWT access & refresh tokens
            (async ()=>{
                try {
                    const response = await fetch("".concat(API_BASE_URL, "/api/v1.0/customers/google-login/"), {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify({
                            id_token: idToken
                        })
                    });
                    const json = await response.json().catch(()=>({}));
                    if (response.ok && json.success !== false) {
                        const payload = (json === null || json === void 0 ? void 0 : json.data) || json;
                        const { access, refresh } = payload;
                        if (access) {
                            localStorage.setItem('access_token', access);
                            localStorage.setItem('access', access);
                        }
                        if (refresh) {
                            localStorage.setItem('refresh_token', refresh);
                            localStorage.setItem('refresh', refresh);
                        }
                        await checkAuth();
                        return;
                    }
                    // Fallback token creation via customer register + JWT create
                    const safeName = fullName.slice(0, 20);
                    const derivedPassword = "Ggl_".concat(sub.slice(-10), "_Sb!2026");
                    const candidateUsernames = [
                        "google_".concat(sub),
                        "google_u_".concat(sub.slice(-12))
                    ];
                    let access = null;
                    let refresh = null;
                    for (const candidateUsername of candidateUsernames){
                        const jwtRes = await fetch("".concat(API_BASE_URL, "/auth/jwt/create/"), {
                            method: 'POST',
                            headers: {
                                'Content-Type': 'application/json'
                            },
                            body: JSON.stringify({
                                username: candidateUsername,
                                password: derivedPassword
                            })
                        });
                        if (jwtRes.ok) {
                            var _jwtData_data, _jwtData_data1;
                            const jwtData = await jwtRes.json().catch(()=>({}));
                            var _jwtData_data_access;
                            access = (_jwtData_data_access = jwtData === null || jwtData === void 0 ? void 0 : (_jwtData_data = jwtData.data) === null || _jwtData_data === void 0 ? void 0 : _jwtData_data.access) !== null && _jwtData_data_access !== void 0 ? _jwtData_data_access : jwtData === null || jwtData === void 0 ? void 0 : jwtData.access;
                            var _jwtData_data_refresh;
                            refresh = (_jwtData_data_refresh = jwtData === null || jwtData === void 0 ? void 0 : (_jwtData_data1 = jwtData.data) === null || _jwtData_data1 === void 0 ? void 0 : _jwtData_data1.refresh) !== null && _jwtData_data_refresh !== void 0 ? _jwtData_data_refresh : jwtData === null || jwtData === void 0 ? void 0 : jwtData.refresh;
                            if (access) break;
                        }
                        const regRes = await fetch("".concat(API_BASE_URL, "/api/v1.0/customers/register/"), {
                            method: 'POST',
                            headers: {
                                'Content-Type': 'application/json'
                            },
                            body: JSON.stringify({
                                username: candidateUsername,
                                password: derivedPassword,
                                name: safeName,
                                email: email,
                                phone: ' ',
                                shipping_address: ''
                            })
                        });
                        if (regRes.ok) {
                            const jwtResAfterReg = await fetch("".concat(API_BASE_URL, "/auth/jwt/create/"), {
                                method: 'POST',
                                headers: {
                                    'Content-Type': 'application/json'
                                },
                                body: JSON.stringify({
                                    username: candidateUsername,
                                    password: derivedPassword
                                })
                            });
                            if (jwtResAfterReg.ok) {
                                var _jwtData_data2, _jwtData_data3;
                                const jwtData = await jwtResAfterReg.json().catch(()=>({}));
                                var _jwtData_data_access1;
                                access = (_jwtData_data_access1 = jwtData === null || jwtData === void 0 ? void 0 : (_jwtData_data2 = jwtData.data) === null || _jwtData_data2 === void 0 ? void 0 : _jwtData_data2.access) !== null && _jwtData_data_access1 !== void 0 ? _jwtData_data_access1 : jwtData === null || jwtData === void 0 ? void 0 : jwtData.access;
                                var _jwtData_data_refresh1;
                                refresh = (_jwtData_data_refresh1 = jwtData === null || jwtData === void 0 ? void 0 : (_jwtData_data3 = jwtData.data) === null || _jwtData_data3 === void 0 ? void 0 : _jwtData_data3.refresh) !== null && _jwtData_data_refresh1 !== void 0 ? _jwtData_data_refresh1 : jwtData === null || jwtData === void 0 ? void 0 : jwtData.refresh;
                                if (access) break;
                            }
                        }
                    }
                    if (access) {
                        localStorage.setItem('access_token', access);
                        localStorage.setItem('access', access);
                        if (refresh) {
                            localStorage.setItem('refresh_token', refresh);
                            localStorage.setItem('refresh', refresh);
                        }
                        await checkAuth();
                    }
                } catch (bgErr) {
                    console.error('Background Google token sync error:', bgErr);
                }
            })();
            return {
                success: true,
                data: immediateUser
            };
        } catch (error) {
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].error(error.message || 'Google login failed');
            return {
                success: false,
                error: error.message
            };
        }
    };
    const register = async (userData)=>{
        try {
            const response = await fetch("".concat(API_BASE_URL, "/auth/users/"), {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(userData)
            });
            if (!response.ok) {
                const error = await response.json();
                const errorMessage = Object.values(error).flat().join(', ');
                throw new Error(errorMessage || 'Registration failed');
            }
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].success('Registration successful! Please login.');
            router.push('/login');
            return {
                success: true
            };
        } catch (error) {
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].error(error.message);
            return {
                success: false,
                error: error.message
            };
        }
    };
    const logout = ()=>{
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        localStorage.removeItem('access');
        localStorage.removeItem('refresh');
        localStorage.removeItem('google_profile');
        setUser(null);
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].success('Logged out successfully');
        router.push('/login');
    };
    const resetPassword = async (email)=>{
        try {
            const response = await fetch("".concat(API_BASE_URL, "/auth/users/reset_password/"), {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    email
                })
            });
            if (!response.ok) {
                throw new Error('Failed to send reset email');
            }
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].success('Password reset email sent!');
            return {
                success: true
            };
        } catch (error) {
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].error(error.message);
            return {
                success: false,
                error: error.message
            };
        }
    };
    const resetPasswordConfirm = async (uid, token, new_password)=>{
        try {
            const response = await fetch("".concat(API_BASE_URL, "/auth/users/reset_password_confirm/"), {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    uid,
                    token,
                    new_password,
                    re_new_password: new_password
                })
            });
            if (!response.ok) {
                throw new Error('Failed to reset password');
            }
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].success('Password reset successful! Please login.');
            router.push('/login');
            return {
                success: true
            };
        } catch (error) {
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].error(error.message);
            return {
                success: false,
                error: error.message
            };
        }
    };
    const updateProfile = async (profileData)=>{
        const token = localStorage.getItem('access_token') || localStorage.getItem('access');
        try {
            const gp = getStoredGoogleProfile();
            if (gp && (profileData === null || profileData === void 0 ? void 0 : profileData.customer)) {
                const updatedGp = {
                    ...gp,
                    name: profileData.customer.name || gp.name,
                    email: profileData.customer.email || gp.email,
                    phone: profileData.customer.phone || gp.phone || '',
                    shipping_address: profileData.customer.shipping_address || gp.shipping_address || ''
                };
                localStorage.setItem('google_profile', JSON.stringify(updatedGp));
            }
            const sanitizedPayload = (profileData === null || profileData === void 0 ? void 0 : profileData.customer) ? {
                ...profileData,
                customer: {
                    ...profileData.customer,
                    name: (profileData.customer.name || '').trim().slice(0, 20)
                }
            } : profileData;
            const response = await fetch("".concat(API_BASE_URL, "/auth/users/me/"), {
                method: 'PATCH',
                headers: {
                    'Authorization': "JWT ".concat(token),
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(sanitizedPayload)
            });
            if (!response.ok) {
                throw new Error('Failed to update profile');
            }
            const data = await response.json();
            setUser(mergeUserWithGoogleProfile(data.data ? data.data : data));
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].success('Profile updated successfully!');
            return {
                success: true
            };
        } catch (error) {
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].error(error.message);
            return {
                success: false,
                error: error.message
            };
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(AuthContext.Provider, {
        value: {
            user,
            loading,
            login,
            googleLogin,
            register,
            logout,
            resetPassword,
            resetPasswordConfirm,
            updateProfile,
            checkAuth
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/src/context/AuthContext.jsx",
        lineNumber: 426,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_s(AuthProvider, "J17Kp8z+0ojgAqGoY5o3BCjwWms=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"]
    ];
});
_c = AuthProvider;
const useAuth = ()=>{
    _s1();
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within AuthProvider');
    }
    return context;
};
_s1(useAuth, "b9L3QQ+jgeyIrH0NfHrJ8nn7VMU=");
var _c;
__turbopack_context__.k.register(_c, "AuthProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/context/i18nConfig.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$i18next$2f$dist$2f$esm$2f$i18next$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/i18next/dist/esm/i18next.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/react-i18next/dist/es/index.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$initReactI18next$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-i18next/dist/es/initReactI18next.js [app-client] (ecmascript)");
;
;
const resources = {
    en: {
        translation: {
            header: {
                helpCenter: "Help Center",
                callCenter: "Call Center",
                liveChat: "Live Chat",
                becomeSeller: "Become a Seller",
                loginRegister: "Login / Register",
                dashboard: "Dashboard",
                logout: "Logout",
                searchPlaceholder: "Search for a product or brand",
                yourLocation: "Your Location",
                shopLocation: "Shop Location",
                allCategories: "All Categories",
                wishlist: "Wishlist",
                cart: "Cart",
                ourStores: "Our Stores",
                viewAllStores: "View All Stores",
                searchStores: "Search stores...",
                loadingStores: "Loading stores...",
                noStoresFound: "No stores found matching",
                exclusiveStore: "Exclusive Store"
            },
            nav: {
                home: "Home",
                exclusive: "Exclusive",
                allProduct: "All Product",
                store: "Store",
                sobarbazarbd: "Sobarbazarbd",
                blog: "Blog",
                contactUs: "Contact us",
                becomeSeller: "Become Seller"
            },
            mobileNav: {
                home: "Home",
                shop: "Shop",
                cart: "Cart",
                wishlist: "Wishlist",
                account: "Account"
            },
            footer: {
                information: "Information",
                customerSupport: "Customer Support",
                myAccount: "My Account",
                allPolicies: "All Policies",
                shopOnTheGo: "Shop on The Go",
                appDescription: "Sobarbazar Bd App is available. Get it now",
                aboutUs: "About Us",
                becomeVendor: "Become a Vendor",
                ourVendors: "Our Vendors",
                blog: "Blog",
                contactUs: "Contact Us",
                helpCenter: "Help Center",
                returnPolicy: "Return Policy",
                privacyPolicy: "Privacy Policy",
                termsConditions: "Terms & Conditions",
                onlineShopping: "Online Shopping",
                orderHistory: "Order History",
                shoppingCart: "Shopping Cart",
                wishlist: "Wishlist",
                login: "Login",
                signUp: "Sign Up",
                vendorPolicy: "Vendor Policy"
            },
            newsletter: {
                heading: "Don't Miss Out on Daily Deals",
                subheading: "SIGN UP FOR THE UPDATE NEWSLETTER",
                placeholder: "Your email address...",
                subscribe: "Subscribe"
            },
            cart: {
                yourCart: "Your Cart",
                shoppingCart: "Shopping Cart",
                items: "Items",
                remove: "Remove",
                subtotal: "Subtotal",
                total: "Total",
                checkout: "Proceed to Checkout",
                viewCart: "View Cart",
                viewFullCart: "View Full Cart",
                emptyCart: "Your cart is empty",
                continueShopping: "Continue Shopping",
                browseProducts: "Browse Products",
                regularItems: "Regular Items",
                exclusiveItems: "Exclusive Items",
                products: "Products",
                exclusive: "Exclusive",
                discount: "Discount",
                delivery: "Delivery",
                quantity: "Qty",
                enterPromoCode: "Enter promo code",
                apply: "Apply"
            },
            language: {
                english: "EN",
                bengali: "বাংলা"
            }
        }
    },
    bn: {
        translation: {
            header: {
                helpCenter: "সাহায্য কেন্দ্র",
                callCenter: "কল সেন্টার",
                liveChat: "লাইভ চ্যাট",
                becomeSeller: "বিক্রেতা হন",
                loginRegister: "লগইন / রেজিস্ট্রেশন",
                dashboard: "ড্যাশবোর্ড",
                logout: "লগআউট",
                searchPlaceholder: "পণ্য বা ব্র্যান্ড খুঁজুন",
                yourLocation: "আপনার অবস্থান",
                shopLocation: "শপ অবস্থান",
                allCategories: "সব ক্যাটাগরি",
                wishlist: "উইশলিস্ট",
                cart: "কার্ট",
                ourStores: "আমাদের স্টোর",
                viewAllStores: "সব স্টোর দেখুন",
                searchStores: "স্টোর খুঁজুন...",
                loadingStores: "স্টোর লোড হচ্ছে...",
                noStoresFound: "কোনো স্টোর পাওয়া যায়নি",
                exclusiveStore: "এক্সক্লুসিভ স্টোর"
            },
            nav: {
                home: "হোম",
                exclusive: "এক্সক্লুসিভ",
                allProduct: "সব পণ্য",
                store: "স্টোর",
                sobarbazarbd: "সবারবাজারবিডি",
                blog: "ব্লগ",
                contactUs: "যোগাযোগ করুন",
                becomeSeller: "বিক্রেতা হন"
            },
            mobileNav: {
                home: "হোম",
                shop: "শপ",
                cart: "কার্ট",
                wishlist: "উইশলিস্ট",
                account: "অ্যাকাউন্ট"
            },
            footer: {
                information: "তথ্য",
                customerSupport: "কাস্টমার সাপোর্ট",
                myAccount: "আমার অ্যাকাউন্ট",
                allPolicies: "সব নীতিমালা",
                shopOnTheGo: "যেকোনো জায়গা থেকে কেনাকাটা করুন",
                appDescription: "সবারবাজার বিডি অ্যাপ পাওয়া যাচ্ছে। এখনই ডাউনলোড করুন",
                aboutUs: "আমাদের সম্পর্কে",
                becomeVendor: "বিক্রেতা হন",
                ourVendors: "আমাদের বিক্রেতারা",
                blog: "ব্লগ",
                contactUs: "যোগাযোগ করুন",
                helpCenter: "সাহায্য কেন্দ্র",
                returnPolicy: "ফেরত নীতি",
                privacyPolicy: "গোপনীয়তা নীতি",
                termsConditions: "শর্তাবলী",
                onlineShopping: "অনলাইন শপিং",
                orderHistory: "অর্ডার ইতিহাস",
                shoppingCart: "শপিং কার্ট",
                wishlist: "উইশলিস্ট",
                login: "লগইন",
                signUp: "সাইন আপ",
                vendorPolicy: "ভেন্ডর নীতি"
            },
            newsletter: {
                heading: "গ্রোসারি ডিলস মিস করবেন না",
                subheading: "আপডেট নিউজলেটারের জন্য সাইন আপ করুন",
                placeholder: "আপনার ইমেইল ঠিকানা...",
                subscribe: "সাবস্ক্রাইব"
            },
            cart: {
                yourCart: "আপনার কার্ট",
                shoppingCart: "শপিং কার্ট",
                items: "আইটেম",
                remove: "মুছুন",
                subtotal: "সাবটোটাল",
                total: "মোট",
                checkout: "চেকআউট করুন",
                viewCart: "কার্ট দেখুন",
                viewFullCart: "পূর্ণ কার্ট দেখুন",
                emptyCart: "আপনার কার্ট খালি",
                continueShopping: "কেনাকাটা চালিয়ে যান",
                browseProducts: "পণ্য দেখুন",
                regularItems: "সাধারণ পণ্য",
                exclusiveItems: "এক্সক্লুসিভ পণ্য",
                products: "পণ্য",
                exclusive: "এক্সক্লুসিভ",
                discount: "ছাড়",
                delivery: "ডেলিভারি",
                quantity: "পরিমাণ",
                enterPromoCode: "প্রোমো কোড দিন",
                apply: "প্রয়োগ করুন"
            },
            language: {
                english: "EN",
                bengali: "বাংলা"
            }
        }
    }
};
// SSR-safe initialization: no browser APIs used here
if (!__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$i18next$2f$dist$2f$esm$2f$i18next$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].isInitialized) {
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$i18next$2f$dist$2f$esm$2f$i18next$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].use(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$initReactI18next$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["initReactI18next"]).init({
        resources,
        lng: "en",
        fallbackLng: "en",
        defaultNS: "translation",
        interpolation: {
            escapeValue: false
        },
        // Disable react suspense to avoid SSR issues
        react: {
            useSuspense: false
        }
    });
}
const __TURBOPACK__default__export__ = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$i18next$2f$dist$2f$esm$2f$i18next$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/Header/data/headerConfig.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "headerConfig",
    ()=>headerConfig
]);
const headerConfig = {
    logo: {
        src: "/assets/images/logo/logo.png",
        alt: "Logo"
    },
    topLinks: [
        {
            text: "About Us",
            href: "/about-us"
        },
        {
            text: "Become A Seller",
            href: "/become-seller",
            highlight: true
        },
        {
            text: "Return Policy",
            href: "/return-policy"
        },
        {
            text: "Contact Us",
            href: "/contact"
        }
    ],
    helpCenter: [
        {
            icon: "ph ph-headset",
            text: "Call Center",
            href: "/contact"
        },
        {
            icon: "ph ph-chat-circle-dots",
            text: "Live Chat",
            href: "/contact"
        }
    ],
    contact: {
        phone: "01348080750",
        icon: "ph ph-phone-call"
    }
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/Header/data/navigation.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "navigation",
    ()=>navigation
]);
const navigation = [
    {
        title: "Home",
        titleKey: "nav.home",
        path: "/"
    },
    {
        badge: {
            text: "Hot",
            color: "danger"
        },
        title: "Exclusive",
        titleKey: "nav.exclusive",
        path: "/exclusive"
    },
    {
        badge: {
            text: "Hot",
            color: "danger"
        },
        title: "Hot Deals",
        path: "/hot-deals"
    },
    {
        title: "Daily Deals",
        path: "/daily-deals"
    },
    {
        badge: {
            text: "New",
            color: "tertiary"
        },
        title: "All Product",
        titleKey: "nav.allProduct",
        path: "/shop"
    },
    {
        title: "Store",
        titleKey: "nav.store",
        path: "/vendor",
        hasMegaMenu: true
    },
    {
        title: "SobarbazarBD",
        titleKey: "nav.sobarbazarbd",
        path: "/shop?store=23"
    },
    {
        title: "Blog",
        titleKey: "nav.blog",
        path: "/blog"
    },
    {
        title: "Contact us",
        titleKey: "nav.contactUs",
        path: "/contact"
    },
    {
        title: "Become Seller",
        titleKey: "nav.becomeSeller",
        path: "/become-seller",
        mobileOnly: true
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/Header/data/selectOptions.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "categoryOptions",
    ()=>categoryOptions,
    "locationOptions",
    ()=>locationOptions
]);
const categoryOptions = [
    {
        value: 1,
        label: "All Categories"
    },
    {
        value: 2,
        label: "Grocery"
    },
    {
        value: 3,
        label: "Breakfast & Dairy"
    },
    {
        value: 4,
        label: "Vegetables"
    },
    {
        value: 5,
        label: "Milks and Dairies"
    },
    {
        value: 6,
        label: "Pet Foods & Toy"
    },
    {
        value: 7,
        label: "Breads & Bakery"
    },
    {
        value: 8,
        label: "Fresh Seafood"
    },
    {
        value: 9,
        label: "Fronzen Foods"
    },
    {
        value: 10,
        label: "Noodles & Rice"
    },
    {
        value: 11,
        label: "Ice Cream"
    }
];
const locationOptions = [
    {
        value: 1,
        label: "Bangladesh"
    },
    {
        value: 2,
        label: "Bangladesh"
    },
    {
        value: 3,
        label: "Bangladesh"
    },
    {
        value: 4,
        label: "Bangladesh"
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/TextSlider.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$fast$2d$marquee$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-fast-marquee/dist/index.js [app-client] (ecmascript)");
;
;
;
const TextSlider = ()=>{
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "text-slider-section overflow-hidden bg-neutral-600 py-8",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "text-slider d-flex align-items-center gap-2",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$fast$2d$marquee$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                speed: 120,
                pauseOnHover: true,
                className: "Marquee_text-slider",
                children: [
                    "T-Shirt Offer",
                    "Best Selling Offer",
                    "Limited Offer Sales",
                    "Spring Collection",
                    "Hot Deal Products",
                    "Our Services"
                ].map((item, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "d-flex flex-nowrap flex-shrink-0 align-items-center gap-2 mx-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "flex-shrink-0",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                    src: "/assets/images/icon/star-color.png",
                                    alt: "icon",
                                    style: {
                                        width: "16px",
                                        height: "16px",
                                        objectFit: "contain"
                                    }
                                }, void 0, false, {
                                    fileName: "[project]/src/components/TextSlider.jsx",
                                    lineNumber: 26,
                                    columnNumber: 17
                                }, ("TURBOPACK compile-time value", void 0))
                            }, void 0, false, {
                                fileName: "[project]/src/components/TextSlider.jsx",
                                lineNumber: 25,
                                columnNumber: 15
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-white m-0 fw-semibold",
                                style: {
                                    fontSize: "14px"
                                },
                                children: item
                            }, void 0, false, {
                                fileName: "[project]/src/components/TextSlider.jsx",
                                lineNumber: 34,
                                columnNumber: 15
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, index, true, {
                        fileName: "[project]/src/components/TextSlider.jsx",
                        lineNumber: 21,
                        columnNumber: 13
                    }, ("TURBOPACK compile-time value", void 0)))
            }, void 0, false, {
                fileName: "[project]/src/components/TextSlider.jsx",
                lineNumber: 8,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0))
        }, void 0, false, {
            fileName: "[project]/src/components/TextSlider.jsx",
            lineNumber: 7,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/src/components/TextSlider.jsx",
        lineNumber: 6,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_c = TextSlider;
const __TURBOPACK__default__export__ = TextSlider;
var _c;
__turbopack_context__.k.register(_c, "TextSlider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/money.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Formats a taka amount for display only. Calculations and API payloads must
 * continue to use the original numeric value.
 */ __turbopack_context__.s([
    "formatMoney",
    ()=>formatMoney
]);
function formatMoney(value) {
    let fallback = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "0";
    const amount = Number(value);
    if (!Number.isFinite(amount)) return fallback;
    return Math.round(amount).toLocaleString("en-BD", {
        maximumFractionDigits: 0
    });
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/CartSidebar.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$CartContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/CartContext.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/react-i18next/dist/es/index.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-i18next/dist/es/useTranslation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$i18nConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/i18nConfig.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$money$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/money.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2d$origin$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/api-origin.js [app-client] (ecmascript)");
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
const API_BASE_URL = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2d$origin$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["API_ORIGIN"];
const resolveImg = function(url) {
    let fallback = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "/assets/images/thumbs/product-img1.png";
    if (!url) return fallback;
    if (url.startsWith("http")) return url;
    return "".concat(API_BASE_URL).concat(url);
};
const CartSidebar = ()=>{
    _s();
    const { t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslation"])();
    const { cartItems, dropshippingItems, cartCount, loading, updateQuantity, removeFromCart, removeDropshippingFromCart, refreshCart, isSidebarOpen, closeSidebar, deliveryZone, setDeliveryZone } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$CartContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCart"])();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CartSidebar.useEffect": ()=>{
            if (isSidebarOpen) {
                refreshCart();
                document.body.style.overflow = "hidden";
            } else {
                document.body.style.overflow = "";
            }
            return ({
                "CartSidebar.useEffect": ()=>{
                    document.body.style.overflow = "";
                }
            })["CartSidebar.useEffect"];
        }
    }["CartSidebar.useEffect"], [
        isSidebarOpen
    ]);
    const handleQuantityChange = async (itemId, newQuantity)=>{
        if (newQuantity < 1) return;
        await updateQuantity(itemId, newQuantity);
    };
    const handleRemove = async (itemId)=>{
        await removeFromCart(itemId);
    };
    const handleRemoveExclusive = async (itemId)=>{
        await removeDropshippingFromCart(itemId);
    };
    // Calculate subtotal for regular items
    const subtotal = cartItems.reduce((sum, item)=>{
        return sum + (item.discounted_price || 0);
    }, 0);
    // Calculate subtotal for exclusive items
    const exclusiveSubtotal = dropshippingItems.reduce((sum, item)=>{
        return sum + (parseFloat(item.subtotal) || 0);
    }, 0);
    const totalDiscount = cartItems.reduce((sum, item)=>{
        var _item_variant;
        const originalPrice = (((_item_variant = item.variant) === null || _item_variant === void 0 ? void 0 : _item_variant.price) || 0) * item.quantity;
        const discountedPrice = item.discounted_price || 0;
        return sum + (originalPrice - discountedPrice);
    }, 0);
    const shipping = deliveryZone === "IN" ? 60 : 120;
    const total = subtotal + exclusiveSubtotal + shipping;
    const hasItems = cartItems.length > 0 || dropshippingItems.length > 0;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "cart-sidebar-overlay ".concat(isSidebarOpen ? "active" : ""),
                onClick: closeSidebar
            }, void 0, false, {
                fileName: "[project]/src/components/CartSidebar.jsx",
                lineNumber: 83,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "cart-sidebar ".concat(isSidebarOpen ? "open" : ""),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "cart-sidebar__header",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "cart-sidebar__header-top",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "cart-sidebar__title",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                            className: "ph ph-shopping-cart-simple"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/CartSidebar.jsx",
                                            lineNumber: 94,
                                            columnNumber: 15
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: t("cart.shoppingCart")
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/CartSidebar.jsx",
                                            lineNumber: 95,
                                            columnNumber: 15
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "cart-sidebar__badge",
                                            children: cartCount
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/CartSidebar.jsx",
                                            lineNumber: 96,
                                            columnNumber: 15
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/CartSidebar.jsx",
                                    lineNumber: 93,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    className: "cart-sidebar__close",
                                    onClick: closeSidebar,
                                    "aria-label": "Close cart",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                        className: "ph ph-x"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/CartSidebar.jsx",
                                        lineNumber: 104,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0))
                                }, void 0, false, {
                                    fileName: "[project]/src/components/CartSidebar.jsx",
                                    lineNumber: 98,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/CartSidebar.jsx",
                            lineNumber: 92,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0))
                    }, void 0, false, {
                        fileName: "[project]/src/components/CartSidebar.jsx",
                        lineNumber: 91,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "cart-sidebar__items",
                        children: loading && !hasItems ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "cart-sidebar__empty",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "spinner-border",
                                style: {
                                    color: "var(--main-600)"
                                },
                                role: "status",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "visually-hidden",
                                    children: "Loading..."
                                }, void 0, false, {
                                    fileName: "[project]/src/components/CartSidebar.jsx",
                                    lineNumber: 126,
                                    columnNumber: 17
                                }, ("TURBOPACK compile-time value", void 0))
                            }, void 0, false, {
                                fileName: "[project]/src/components/CartSidebar.jsx",
                                lineNumber: 125,
                                columnNumber: 15
                            }, ("TURBOPACK compile-time value", void 0))
                        }, void 0, false, {
                            fileName: "[project]/src/components/CartSidebar.jsx",
                            lineNumber: 124,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0)) : !hasItems ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "cart-sidebar__empty",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                    className: "ph ph-shopping-cart-simple cart-sidebar__empty-icon"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/CartSidebar.jsx",
                                    lineNumber: 131,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "cart-sidebar__empty-text",
                                    children: t("cart.emptyCart")
                                }, void 0, false, {
                                    fileName: "[project]/src/components/CartSidebar.jsx",
                                    lineNumber: 132,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    href: "/shop",
                                    className: "cart-sidebar__btn-shop",
                                    onClick: closeSidebar,
                                    children: t("cart.browseProducts")
                                }, void 0, false, {
                                    fileName: "[project]/src/components/CartSidebar.jsx",
                                    lineNumber: 133,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/CartSidebar.jsx",
                            lineNumber: 130,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                            children: [
                                cartItems.map((item)=>{
                                    var _item_product, _item_variant, _item_product1, _item_product2, _item_product3, _item_variant1, _item_variant2;
                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "cart-sidebar__item",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                href: "/product/".concat(((_item_product = item.product) === null || _item_product === void 0 ? void 0 : _item_product.slug) || ""),
                                                className: "cart-sidebar__item-img",
                                                onClick: closeSidebar,
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                    src: resolveImg((_item_variant = item.variant) === null || _item_variant === void 0 ? void 0 : _item_variant.image),
                                                    alt: ((_item_product1 = item.product) === null || _item_product1 === void 0 ? void 0 : _item_product1.name) || "Product",
                                                    onError: (e)=>{
                                                        e.target.onerror = null;
                                                        e.target.src = "/assets/images/thumbs/product-img1.png";
                                                    }
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/CartSidebar.jsx",
                                                    lineNumber: 151,
                                                    columnNumber: 19
                                                }, ("TURBOPACK compile-time value", void 0))
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/CartSidebar.jsx",
                                                lineNumber: 146,
                                                columnNumber: 17
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "cart-sidebar__item-details",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "cart-sidebar__item-top",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                                href: "/product/".concat(((_item_product2 = item.product) === null || _item_product2 === void 0 ? void 0 : _item_product2.slug) || ""),
                                                                className: "cart-sidebar__item-name",
                                                                onClick: closeSidebar,
                                                                children: (_item_product3 = item.product) === null || _item_product3 === void 0 ? void 0 : _item_product3.name
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/CartSidebar.jsx",
                                                                lineNumber: 159,
                                                                columnNumber: 21
                                                            }, ("TURBOPACK compile-time value", void 0)),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                type: "button",
                                                                className: "cart-sidebar__item-remove",
                                                                onClick: ()=>handleRemove(item.id),
                                                                disabled: loading,
                                                                "aria-label": "Remove item",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                                    className: "ph ph-trash"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/CartSidebar.jsx",
                                                                    lineNumber: 173,
                                                                    columnNumber: 23
                                                                }, ("TURBOPACK compile-time value", void 0))
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/CartSidebar.jsx",
                                                                lineNumber: 166,
                                                                columnNumber: 21
                                                            }, ("TURBOPACK compile-time value", void 0))
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/CartSidebar.jsx",
                                                        lineNumber: 158,
                                                        columnNumber: 19
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "cart-sidebar__item-variant",
                                                        children: (_item_variant1 = item.variant) === null || _item_variant1 === void 0 ? void 0 : _item_variant1.name
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/CartSidebar.jsx",
                                                        lineNumber: 176,
                                                        columnNumber: 19
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "cart-sidebar__item-bottom",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "cart-sidebar__qty",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                        type: "button",
                                                                        className: "cart-sidebar__qty-btn",
                                                                        onClick: ()=>handleQuantityChange(item.id, item.quantity - 1),
                                                                        disabled: loading || item.quantity <= 1,
                                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                                            className: "ph ph-minus"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/components/CartSidebar.jsx",
                                                                            lineNumber: 189,
                                                                            columnNumber: 25
                                                                        }, ("TURBOPACK compile-time value", void 0))
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/CartSidebar.jsx",
                                                                        lineNumber: 181,
                                                                        columnNumber: 23
                                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "cart-sidebar__qty-value",
                                                                        children: item.quantity
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/CartSidebar.jsx",
                                                                        lineNumber: 191,
                                                                        columnNumber: 23
                                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                        type: "button",
                                                                        className: "cart-sidebar__qty-btn",
                                                                        onClick: ()=>handleQuantityChange(item.id, item.quantity + 1),
                                                                        disabled: loading || item.quantity >= (((_item_variant2 = item.variant) === null || _item_variant2 === void 0 ? void 0 : _item_variant2.available_stock) || 99),
                                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                                            className: "ph ph-plus"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/components/CartSidebar.jsx",
                                                                            lineNumber: 205,
                                                                            columnNumber: 25
                                                                        }, ("TURBOPACK compile-time value", void 0))
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/CartSidebar.jsx",
                                                                        lineNumber: 194,
                                                                        columnNumber: 23
                                                                    }, ("TURBOPACK compile-time value", void 0))
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/CartSidebar.jsx",
                                                                lineNumber: 180,
                                                                columnNumber: 21
                                                            }, ("TURBOPACK compile-time value", void 0)),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "cart-sidebar__item-price",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "cart-sidebar__price-current",
                                                                        children: [
                                                                            "৳",
                                                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$money$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatMoney"])(item.discounted_price)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/src/components/CartSidebar.jsx",
                                                                        lineNumber: 209,
                                                                        columnNumber: 23
                                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                                    item.total_price !== item.discounted_price && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "cart-sidebar__price-original",
                                                                        children: [
                                                                            "৳",
                                                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$money$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatMoney"])(item.total_price)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/src/components/CartSidebar.jsx",
                                                                        lineNumber: 213,
                                                                        columnNumber: 25
                                                                    }, ("TURBOPACK compile-time value", void 0))
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/CartSidebar.jsx",
                                                                lineNumber: 208,
                                                                columnNumber: 21
                                                            }, ("TURBOPACK compile-time value", void 0))
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/CartSidebar.jsx",
                                                        lineNumber: 179,
                                                        columnNumber: 19
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/CartSidebar.jsx",
                                                lineNumber: 157,
                                                columnNumber: 17
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, item.id, true, {
                                        fileName: "[project]/src/components/CartSidebar.jsx",
                                        lineNumber: 145,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0));
                                }),
                                dropshippingItems.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "cart-sidebar__item",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                href: "/exclusive/".concat(item.product || ""),
                                                className: "cart-sidebar__item-img",
                                                onClick: closeSidebar,
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                    src: resolveImg(item.product_image_url),
                                                    alt: item.product_name || "Exclusive Product",
                                                    onError: (e)=>{
                                                        e.target.onerror = null;
                                                        e.target.src = "/assets/images/thumbs/product-img1.png";
                                                    }
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/CartSidebar.jsx",
                                                    lineNumber: 231,
                                                    columnNumber: 21
                                                }, ("TURBOPACK compile-time value", void 0))
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/CartSidebar.jsx",
                                                lineNumber: 226,
                                                columnNumber: 19
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "cart-sidebar__item-details",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "cart-sidebar__item-top",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                style: {
                                                                    display: "flex",
                                                                    flexDirection: "column",
                                                                    gap: "4px",
                                                                    flex: 1
                                                                },
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "badge bg-danger-600 text-white",
                                                                        style: {
                                                                            fontSize: "10px",
                                                                            padding: "2px 8px",
                                                                            alignSelf: "flex-start",
                                                                            borderRadius: "4px"
                                                                        },
                                                                        children: t("cart.exclusive")
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/CartSidebar.jsx",
                                                                        lineNumber: 243,
                                                                        columnNumber: 25
                                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                                        href: "/exclusive/".concat(item.product || ""),
                                                                        className: "cart-sidebar__item-name",
                                                                        onClick: closeSidebar,
                                                                        children: item.product_name || t("cart.exclusive")
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/CartSidebar.jsx",
                                                                        lineNumber: 251,
                                                                        columnNumber: 25
                                                                    }, ("TURBOPACK compile-time value", void 0))
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/CartSidebar.jsx",
                                                                lineNumber: 242,
                                                                columnNumber: 23
                                                            }, ("TURBOPACK compile-time value", void 0)),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                type: "button",
                                                                className: "cart-sidebar__item-remove",
                                                                onClick: ()=>handleRemoveExclusive(item.id),
                                                                disabled: loading,
                                                                "aria-label": "Remove item",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                                    className: "ph ph-trash"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/CartSidebar.jsx",
                                                                    lineNumber: 266,
                                                                    columnNumber: 25
                                                                }, ("TURBOPACK compile-time value", void 0))
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/CartSidebar.jsx",
                                                                lineNumber: 259,
                                                                columnNumber: 23
                                                            }, ("TURBOPACK compile-time value", void 0))
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/CartSidebar.jsx",
                                                        lineNumber: 241,
                                                        columnNumber: 21
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    (item.size || item.color) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "cart-sidebar__item-variant",
                                                        children: [
                                                            item.size,
                                                            item.color
                                                        ].filter(Boolean).join(" / ")
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/CartSidebar.jsx",
                                                        lineNumber: 270,
                                                        columnNumber: 23
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "cart-sidebar__item-bottom",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                style: {
                                                                    display: "flex",
                                                                    alignItems: "center",
                                                                    minWidth: 0
                                                                },
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    style: {
                                                                        fontSize: "13px",
                                                                        color: "#666",
                                                                        whiteSpace: "nowrap"
                                                                    },
                                                                    children: [
                                                                        t("cart.quantity"),
                                                                        ": ",
                                                                        item.quantity
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/components/CartSidebar.jsx",
                                                                    lineNumber: 276,
                                                                    columnNumber: 25
                                                                }, ("TURBOPACK compile-time value", void 0))
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/CartSidebar.jsx",
                                                                lineNumber: 275,
                                                                columnNumber: 23
                                                            }, ("TURBOPACK compile-time value", void 0)),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "cart-sidebar__item-price",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "cart-sidebar__price-current",
                                                                    children: [
                                                                        "৳",
                                                                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$money$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatMoney"])(item.subtotal)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/components/CartSidebar.jsx",
                                                                    lineNumber: 281,
                                                                    columnNumber: 25
                                                                }, ("TURBOPACK compile-time value", void 0))
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/CartSidebar.jsx",
                                                                lineNumber: 280,
                                                                columnNumber: 23
                                                            }, ("TURBOPACK compile-time value", void 0))
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/CartSidebar.jsx",
                                                        lineNumber: 274,
                                                        columnNumber: 21
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/CartSidebar.jsx",
                                                lineNumber: 240,
                                                columnNumber: 19
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, "exclusive-".concat(item.id), true, {
                                        fileName: "[project]/src/components/CartSidebar.jsx",
                                        lineNumber: 225,
                                        columnNumber: 17
                                    }, ("TURBOPACK compile-time value", void 0)))
                            ]
                        }, void 0, true)
                    }, void 0, false, {
                        fileName: "[project]/src/components/CartSidebar.jsx",
                        lineNumber: 122,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    hasItems && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "cart-sidebar__footer",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "cart-sidebar__delivery",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "cart-sidebar__delivery-label",
                                        children: t("cart.delivery")
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/CartSidebar.jsx",
                                        lineNumber: 298,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "cart-sidebar__delivery-toggle",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                className: "cart-sidebar__zone-btn".concat(deliveryZone === "IN" ? " active" : ""),
                                                onClick: ()=>setDeliveryZone("IN"),
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                        className: "ph ph-map-pin"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/CartSidebar.jsx",
                                                        lineNumber: 305,
                                                        columnNumber: 19
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        children: "Inside Dhaka"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/CartSidebar.jsx",
                                                        lineNumber: 306,
                                                        columnNumber: 19
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                        children: "৳60"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/CartSidebar.jsx",
                                                        lineNumber: 307,
                                                        columnNumber: 19
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/CartSidebar.jsx",
                                                lineNumber: 300,
                                                columnNumber: 17
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                className: "cart-sidebar__zone-btn".concat(deliveryZone === "OUT" ? " active" : ""),
                                                onClick: ()=>setDeliveryZone("OUT"),
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                        className: "ph ph-truck"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/CartSidebar.jsx",
                                                        lineNumber: 314,
                                                        columnNumber: 19
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        children: "Outside Dhaka"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/CartSidebar.jsx",
                                                        lineNumber: 315,
                                                        columnNumber: 19
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                        children: "৳120"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/CartSidebar.jsx",
                                                        lineNumber: 316,
                                                        columnNumber: 19
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/CartSidebar.jsx",
                                                lineNumber: 309,
                                                columnNumber: 17
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/CartSidebar.jsx",
                                        lineNumber: 299,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/CartSidebar.jsx",
                                lineNumber: 297,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "cart-sidebar__promo",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        type: "text",
                                        className: "cart-sidebar__promo-input",
                                        placeholder: t("cart.enterPromoCode")
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/CartSidebar.jsx",
                                        lineNumber: 323,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        className: "cart-sidebar__promo-btn",
                                        children: t("cart.apply")
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/CartSidebar.jsx",
                                        lineNumber: 328,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/CartSidebar.jsx",
                                lineNumber: 322,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "cart-sidebar__summary",
                                children: [
                                    subtotal > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "cart-sidebar__summary-row",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: t("cart.products")
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/CartSidebar.jsx",
                                                lineNumber: 337,
                                                columnNumber: 19
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: [
                                                    "৳",
                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$money$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatMoney"])(subtotal)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/CartSidebar.jsx",
                                                lineNumber: 338,
                                                columnNumber: 19
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/CartSidebar.jsx",
                                        lineNumber: 336,
                                        columnNumber: 17
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    exclusiveSubtotal > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "cart-sidebar__summary-row",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: t("cart.exclusive")
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/CartSidebar.jsx",
                                                lineNumber: 343,
                                                columnNumber: 19
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: [
                                                    "৳",
                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$money$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatMoney"])(exclusiveSubtotal)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/CartSidebar.jsx",
                                                lineNumber: 344,
                                                columnNumber: 19
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/CartSidebar.jsx",
                                        lineNumber: 342,
                                        columnNumber: 17
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    totalDiscount > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "cart-sidebar__summary-row cart-sidebar__summary-row--discount",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: t("cart.discount")
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/CartSidebar.jsx",
                                                lineNumber: 349,
                                                columnNumber: 19
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: [
                                                    "-৳",
                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$money$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatMoney"])(totalDiscount)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/CartSidebar.jsx",
                                                lineNumber: 350,
                                                columnNumber: 19
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/CartSidebar.jsx",
                                        lineNumber: 348,
                                        columnNumber: 17
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "cart-sidebar__summary-row",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: t("cart.delivery")
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/CartSidebar.jsx",
                                                lineNumber: 354,
                                                columnNumber: 17
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: [
                                                    "৳",
                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$money$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatMoney"])(shipping)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/CartSidebar.jsx",
                                                lineNumber: 355,
                                                columnNumber: 17
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/CartSidebar.jsx",
                                        lineNumber: 353,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "cart-sidebar__summary-row cart-sidebar__summary-row--total",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: t("cart.total")
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/CartSidebar.jsx",
                                                lineNumber: 358,
                                                columnNumber: 17
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: [
                                                    "৳",
                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$money$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatMoney"])(total)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/CartSidebar.jsx",
                                                lineNumber: 359,
                                                columnNumber: 17
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/CartSidebar.jsx",
                                        lineNumber: 357,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/CartSidebar.jsx",
                                lineNumber: 334,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                href: "/checkout",
                                className: "cart-sidebar__checkout",
                                onClick: closeSidebar,
                                children: [
                                    t("cart.checkout"),
                                    " — ৳",
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$money$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatMoney"])(total)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/CartSidebar.jsx",
                                lineNumber: 364,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                href: "/cart",
                                className: "cart-sidebar__view-cart",
                                onClick: closeSidebar,
                                children: t("cart.viewFullCart")
                            }, void 0, false, {
                                fileName: "[project]/src/components/CartSidebar.jsx",
                                lineNumber: 371,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/CartSidebar.jsx",
                        lineNumber: 295,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/CartSidebar.jsx",
                lineNumber: 89,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true);
};
_s(CartSidebar, "WK5Yxee7xJ+8yacUoTw654XVDe8=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslation"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$CartContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCart"]
    ];
});
_c = CartSidebar;
const __TURBOPACK__default__export__ = CartSidebar;
var _c;
__turbopack_context__.k.register(_c, "CartSidebar");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/Header/HeaderOne.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$jquery$2f$dist$2f$jquery$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/jquery/dist/jquery.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$NavFooterProvider$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/NavFooterProvider.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$CartContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/CartContext.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2d$origin$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/api-origin.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$AuthContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/AuthContext.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/react-i18next/dist/es/index.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-i18next/dist/es/useTranslation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$i18nConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/i18nConfig.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Header$2f$data$2f$headerConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Header/data/headerConfig.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Header$2f$data$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Header/data/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Header$2f$data$2f$selectOptions$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Header/data/selectOptions.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$TextSlider$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/TextSlider.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$CartSidebar$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/CartSidebar.jsx [app-client] (ecmascript)");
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
;
;
;
const MarketIcon = (param)=>{
    let { kind } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        width: "24",
        height: "24",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.8",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": "true",
        children: kind === "search" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                    cx: "10.5",
                    cy: "10.5",
                    r: "6.5"
                }, void 0, false, {
                    fileName: "[project]/src/components/Header/HeaderOne.jsx",
                    lineNumber: 22,
                    columnNumber: 28
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: "m16 16 5 5"
                }, void 0, false, {
                    fileName: "[project]/src/components/Header/HeaderOne.jsx",
                    lineNumber: 22,
                    columnNumber: 66
                }, ("TURBOPACK compile-time value", void 0))
            ]
        }, void 0, true) : kind === "cart" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: "M2 3h3l3 12h11l3-9H6"
                }, void 0, false, {
                    fileName: "[project]/src/components/Header/HeaderOne.jsx",
                    lineNumber: 22,
                    columnNumber: 115
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                    cx: "9",
                    cy: "20",
                    r: "1"
                }, void 0, false, {
                    fileName: "[project]/src/components/Header/HeaderOne.jsx",
                    lineNumber: 22,
                    columnNumber: 148
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                    cx: "18",
                    cy: "20",
                    r: "1"
                }, void 0, false, {
                    fileName: "[project]/src/components/Header/HeaderOne.jsx",
                    lineNumber: 22,
                    columnNumber: 179
                }, ("TURBOPACK compile-time value", void 0))
            ]
        }, void 0, true) : kind === "pin" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: "M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"
                }, void 0, false, {
                    fileName: "[project]/src/components/Header/HeaderOne.jsx",
                    lineNumber: 22,
                    columnNumber: 236
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                    cx: "12",
                    cy: "10",
                    r: "2.5"
                }, void 0, false, {
                    fileName: "[project]/src/components/Header/HeaderOne.jsx",
                    lineNumber: 22,
                    columnNumber: 295
                }, ("TURBOPACK compile-time value", void 0))
            ]
        }, void 0, true) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "M3 6h18M3 12h18M3 18h18"
        }, void 0, false, {
            fileName: "[project]/src/components/Header/HeaderOne.jsx",
            lineNumber: 22,
            columnNumber: 335
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/src/components/Header/HeaderOne.jsx",
        lineNumber: 21,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0));
};
_c = MarketIcon;
const HeaderOne = ()=>{
    var _headerConfig_contact, _user_customer, _user_customer1, _user_customer2, _user_customer3, _i18n_language, _i18n_language1, _i18n_language2, _i18n_language3, _i18n_language4, _user_customer4;
    _s();
    const { cartCount, openSidebar } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$CartContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCart"])();
    const { user, logout } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$AuthContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAuth"])();
    let pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"])();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const { t, i18n } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslation"])();
    const [scroll, setScroll] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const navigationRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [navigationHeight, setNavigationHeight] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "HeaderOne.useEffect": ()=>{
            const element = navigationRef.current;
            if (!element) return;
            const observer = new ResizeObserver({
                "HeaderOne.useEffect": ()=>setNavigationHeight(element.getBoundingClientRect().height)
            }["HeaderOne.useEffect"]);
            observer.observe(element);
            return ({
                "HeaderOne.useEffect": ()=>observer.disconnect()
            })["HeaderOne.useEffect"];
        }
    }["HeaderOne.useEffect"], []);
    const changeLanguage = (lang)=>{
        i18n.changeLanguage(lang);
        try {
            localStorage.setItem("sobarbazar_language", lang);
        } catch (_) {}
    };
    const navFooter = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$NavFooterProvider$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["NavFooterContext"]);
    var _navFooter_ownerInfo;
    const ownerInfo = (_navFooter_ownerInfo = navFooter === null || navFooter === void 0 ? void 0 : navFooter.ownerInfo) !== null && _navFooter_ownerInfo !== void 0 ? _navFooter_ownerInfo : null;
    var _navFooter_categories;
    const categoriesFromApi = (_navFooter_categories = navFooter === null || navFooter === void 0 ? void 0 : navFooter.categories) !== null && _navFooter_categories !== void 0 ? _navFooter_categories : [];
    var _navFooter_exclusiveCategories;
    const exclusiveCategoriesFromApi = (_navFooter_exclusiveCategories = navFooter === null || navFooter === void 0 ? void 0 : navFooter.exclusiveCategories) !== null && _navFooter_exclusiveCategories !== void 0 ? _navFooter_exclusiveCategories : [];
    // Stores for mega menu
    const [stores, setStores] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [storesLoading, setStoresLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [storeSearchQuery, setStoreSearchQuery] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [showFallback, setShowFallback] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "HeaderOne.useEffect": ()=>{
            const t = setTimeout({
                "HeaderOne.useEffect.t": ()=>setShowFallback(true)
            }["HeaderOne.useEffect.t"], 700);
            return ({
                "HeaderOne.useEffect": ()=>clearTimeout(t)
            })["HeaderOne.useEffect"];
        }
    }["HeaderOne.useEffect"], []);
    const fallbackLogo = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Header$2f$data$2f$headerConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["headerConfig"].logo.src;
    var _headerConfig_contact_phone;
    const fallbackPhone = (_headerConfig_contact_phone = (_headerConfig_contact = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Header$2f$data$2f$headerConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["headerConfig"].contact) === null || _headerConfig_contact === void 0 ? void 0 : _headerConfig_contact.phone) !== null && _headerConfig_contact_phone !== void 0 ? _headerConfig_contact_phone : "01713332003";
    // Fetch stores for mega menu
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "HeaderOne.useEffect": ()=>{
            const fetchStores = {
                "HeaderOne.useEffect.fetchStores": async ()=>{
                    try {
                        const response = await fetch("".concat(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2d$origin$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["API_ORIGIN"], "/api/v1.0/stores/public/"));
                        if (response.ok) {
                            const data = await response.json();
                            setStores((data === null || data === void 0 ? void 0 : data.data) || []);
                        }
                    } catch (error) {
                        console.error("Error fetching stores:", error);
                    } finally{
                        setStoresLoading(false);
                    }
                }
            }["HeaderOne.useEffect.fetchStores"];
            fetchStores();
        }
    }["HeaderOne.useEffect"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "HeaderOne.useEffect": ()=>{
            const handleScroll = {
                "HeaderOne.useEffect.handleScroll": ()=>{
                    const next = window.scrollY > 150;
                    setScroll({
                        "HeaderOne.useEffect.handleScroll": (prev)=>prev === next ? prev : next
                    }["HeaderOne.useEffect.handleScroll"]);
                }
            }["HeaderOne.useEffect.handleScroll"];
            handleScroll();
            window.addEventListener("scroll", handleScroll, {
                passive: true
            });
            const selectElement = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$jquery$2f$dist$2f$jquery$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(".js-example-basic-single");
            if (selectElement.length > 0 && typeof selectElement.select2 === "function") {
                selectElement.each({
                    "HeaderOne.useEffect": (_, element)=>{
                        const current = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$jquery$2f$dist$2f$jquery$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(element);
                        if (!current.hasClass("select2-hidden-accessible")) {
                            current.select2();
                        }
                    }
                }["HeaderOne.useEffect"]);
            }
            return ({
                "HeaderOne.useEffect": ()=>{
                    window.removeEventListener("scroll", handleScroll);
                    if (selectElement.length > 0 && typeof selectElement.select2 === "function") {
                        selectElement.each({
                            "HeaderOne.useEffect": (_, element)=>{
                                const current = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$jquery$2f$dist$2f$jquery$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(element);
                                if (current.hasClass("select2-hidden-accessible")) {
                                    current.select2("destroy");
                                }
                            }
                        }["HeaderOne.useEffect"]);
                    }
                }
            })["HeaderOne.useEffect"];
        }
    }["HeaderOne.useEffect"], []);
    // Mobile menu support
    const [menuActive, setMenuActive] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [activeIndex, setActiveIndex] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const handleMenuClick = (index)=>{
        // Only allow dropdown toggle for items that actually have submenus
        const item = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Header$2f$data$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["navigation"][index];
        if (item && item.submenu) {
            setActiveIndex(activeIndex === index ? null : index);
        }
    };
    const handleMenuToggle = ()=>{
        setMenuActive(!menuActive);
    };
    // Search control support
    const [activeSearch, setActiveSearch] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const handleSearchToggle = ()=>{
        setActiveSearch(!activeSearch);
    };
    // category control support
    const [activeCategory, setActiveCategory] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const handleCategoryToggle = ()=>{
        setActiveCategory(!activeCategory);
    };
    const [activeIndexCat, setActiveIndexCat] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const handleCatClick = (index)=>{
        setActiveIndexCat(activeIndexCat === index ? null : index);
    };
    // Close all menus (used by overlay click or navigation)
    const closeAllMenus = ()=>{
        setMenuActive(false);
        setActiveCategory(false);
        setActiveIndex(null);
        setActiveIndexCat(null);
        setStoreSearchQuery(""); // Reset store search when closing menu
    };
    // Reset all menus when route changes
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "HeaderOne.useEffect": ()=>{
            setMenuActive(false);
            setActiveCategory(false);
            setActiveIndex(null);
            setActiveIndexCat(null);
            setStoreSearchQuery(""); // Reset store search on route change
            // Blur any focused element so :focus-within CSS doesn't keep submenus open
            if (typeof document !== "undefined" && document.activeElement instanceof HTMLElement) {
                document.activeElement.blur();
            }
        }
    }["HeaderOne.useEffect"], [
        pathname
    ]);
    // Header search state
    const [headerSearch, setHeaderSearch] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [searchCategory, setSearchCategory] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const handleHeaderSearchSubmit = (e)=>{
        e.preventDefault();
        if (headerSearch && headerSearch.trim().length > 0) {
            router.push("/shop?search=".concat(encodeURIComponent(headerSearch.trim())).concat(searchCategory ? "&category=".concat(searchCategory) : ""));
            setActiveSearch(false);
        }
    };
    // Filter stores based on search query
    const filteredStores = stores.filter((store)=>{
        var _store_name, _store_city, _store_code;
        return ((_store_name = store.name) === null || _store_name === void 0 ? void 0 : _store_name.toLowerCase().includes(storeSearchQuery.toLowerCase())) || ((_store_city = store.city) === null || _store_city === void 0 ? void 0 : _store_city.toLowerCase().includes(storeSearchQuery.toLowerCase())) || ((_store_code = store.code) === null || _store_code === void 0 ? void 0 : _store_code.toLowerCase().includes(storeSearchQuery.toLowerCase()));
    });
    const isActivePath = (path)=>{
        return pathname === path;
    };
    // Helper function to render badge
    const renderBadge = (badge)=>{
        if (!badge) return null;
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "badge-notification bg-".concat(badge.color, "-600 text-white text-sm py-2 px-8 rounded-4"),
            children: badge.text
        }, void 0, false, {
            fileName: "[project]/src/components/Header/HeaderOne.jsx",
            lineNumber: 196,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0));
    };
    const renderSelectOptions = (options)=>{
        return options.map((option)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                value: option.value,
                children: option.label
            }, option.value, false, {
                fileName: "[project]/src/components/Header/HeaderOne.jsx",
                lineNumber: 204,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)));
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "overlay"
            }, void 0, false, {
                fileName: "[project]/src/components/Header/HeaderOne.jsx",
                lineNumber: 213,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "side-overlay ".concat((menuActive || activeCategory) && "show"),
                onClick: closeAllMenus,
                style: {
                    cursor: "pointer"
                }
            }, void 0, false, {
                fileName: "[project]/src/components/Header/HeaderOne.jsx",
                lineNumber: 214,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                onSubmit: handleHeaderSearchSubmit,
                className: "search-box ".concat(activeSearch && "active"),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: handleSearchToggle,
                        type: "button",
                        className: "search-box__close position-absolute inset-block-start-0 inset-inline-end-0 m-16 w-48 h-48 border border-gray-100 rounded-circle flex-center text-white hover-text-gray-800 hover-bg-white text-2xl transition-1",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                            className: "ph ph-x"
                        }, void 0, false, {
                            fileName: "[project]/src/components/Header/HeaderOne.jsx",
                            lineNumber: 230,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0))
                    }, void 0, false, {
                        fileName: "[project]/src/components/Header/HeaderOne.jsx",
                        lineNumber: 225,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "container",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "position-relative",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                    type: "text",
                                    className: "form-control py-16 px-24 text-xl rounded-pill pe-64",
                                    placeholder: t("header.searchPlaceholder"),
                                    value: headerSearch,
                                    onChange: (e)=>setHeaderSearch(e.target.value),
                                    suppressHydrationWarning: true
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                    lineNumber: 234,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "submit",
                                    className: "w-48 h-48 bg-main-600 rounded-circle flex-center text-xl text-white position-absolute top-50 translate-middle-y inset-inline-end-0 me-8",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                        className: "ph ph-magnifying-glass"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                        lineNumber: 246,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0))
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                    lineNumber: 242,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/Header/HeaderOne.jsx",
                            lineNumber: 233,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0))
                    }, void 0, false, {
                        fileName: "[project]/src/components/Header/HeaderOne.jsx",
                        lineNumber: 232,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/Header/HeaderOne.jsx",
                lineNumber: 221,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mobile-menu scroll-sm d-lg-none d-block ".concat(menuActive && "active"),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: ()=>{
                            handleMenuToggle();
                            setActiveIndex(null);
                        },
                        type: "button",
                        className: "close-button",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                className: "ph ph-x"
                            }, void 0, false, {
                                fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                lineNumber: 267,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0)),
                            " "
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/Header/HeaderOne.jsx",
                        lineNumber: 259,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mobile-menu__inner",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                href: "/",
                                className: "mobile-menu__logo",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                    src: "/assets/images/logo/sobarbazarbd-brand.png",
                                    alt: "SobarbazarBD"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                    lineNumber: 271,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0))
                            }, void 0, false, {
                                fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                lineNumber: 270,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mobile-menu__menu",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                    className: "nav-menu flex-align nav-menu--mobile",
                                    children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Header$2f$data$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["navigation"].map((item, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                            onClick: ()=>handleMenuClick(index),
                                            className: "on-hover-item nav-menu__item ".concat(item.submenu ? "has-submenu" : "", " ").concat(activeIndex === index ? "d-block" : ""),
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                    href: item.path,
                                                    className: "nav-menu__link nav-menu__link--mobile",
                                                    onClick: ()=>{
                                                        if (!item.submenu) setMenuActive(false);
                                                    },
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "nav-menu__link-content",
                                                        children: [
                                                            item.titleKey ? t(item.titleKey, {
                                                                defaultValue: item.title
                                                            }) : item.title,
                                                            item.badge && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "badge-notification-mobile bg-".concat(item.badge.color, "-600 text-white"),
                                                                children: item.badge.text
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                                                lineNumber: 293,
                                                                columnNumber: 38
                                                            }, ("TURBOPACK compile-time value", void 0))
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                                        lineNumber: 291,
                                                        columnNumber: 21
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                                    lineNumber: 284,
                                                    columnNumber: 19
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                item.submenu && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                                    className: "on-hover-dropdown common-dropdown nav-submenu scroll-sm ".concat(activeIndex === index ? "open" : ""),
                                                    children: item.submenu.map((subItem, subIndex)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                            className: "common-dropdown__item nav-submenu__item",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                                href: subItem.path,
                                                                className: "common-dropdown__link nav-submenu__link hover-bg-neutral-100",
                                                                onClick: ()=>{
                                                                    setActiveIndex(null);
                                                                    setMenuActive(false);
                                                                },
                                                                children: subItem.title
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                                                lineNumber: 304,
                                                                columnNumber: 27
                                                            }, ("TURBOPACK compile-time value", void 0))
                                                        }, subIndex, false, {
                                                            fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                                            lineNumber: 303,
                                                            columnNumber: 25
                                                        }, ("TURBOPACK compile-time value", void 0)))
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                                    lineNumber: 297,
                                                    columnNumber: 21
                                                }, ("TURBOPACK compile-time value", void 0))
                                            ]
                                        }, index, true, {
                                            fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                            lineNumber: 277,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0)))
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                    lineNumber: 275,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0))
                            }, void 0, false, {
                                fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                lineNumber: 273,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/Header/HeaderOne.jsx",
                        lineNumber: 269,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/Header/HeaderOne.jsx",
                lineNumber: 254,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "header-top bg-main-600 flex-between",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "container container-lg",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex-between flex-wrap gap-8",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                className: "flex-align flex-wrap d-none d-md-flex",
                                children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Header$2f$data$2f$headerConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["headerConfig"].topLinks.map((link, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                        className: "border-right-item",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            href: link.href,
                                            className: link.highlight ? 'header-top__highlight-link' : 'text-white text-sm hover-text-decoration-underline',
                                            children: [
                                                link.highlight && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                    className: "ph-fill ph-storefront me-1"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                                    lineNumber: 338,
                                                    columnNumber: 40
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                link.text
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                            lineNumber: 334,
                                            columnNumber: 19
                                        }, ("TURBOPACK compile-time value", void 0))
                                    }, index, false, {
                                        fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                        lineNumber: 333,
                                        columnNumber: 17
                                    }, ("TURBOPACK compile-time value", void 0)))
                            }, void 0, false, {
                                fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                lineNumber: 331,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                className: "header-top__right flex-align flex-wrap",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                        className: "on-hover-item border-right-item border-right-item-sm-space has-submenu arrow-white",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                href: "#",
                                                className: "text-white text-sm py-8",
                                                children: t("header.helpCenter")
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                                lineNumber: 346,
                                                columnNumber: 17
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                                className: "on-hover-dropdown common-dropdown common-dropdown--sm max-h-200 scroll-sm px-0 py-8",
                                                children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Header$2f$data$2f$headerConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["headerConfig"].helpCenter.map((item, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                        className: "nav-submenu__item",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                            href: item.href,
                                                            className: "nav-submenu__link hover-bg-gray-100 text-gray-500 text-xs py-6 px-16 flex-align gap-8 rounded-0",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "text-sm d-flex",
                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                                        className: item.icon
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                                                        lineNumber: 357,
                                                                        columnNumber: 27
                                                                    }, ("TURBOPACK compile-time value", void 0))
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                                                    lineNumber: 356,
                                                                    columnNumber: 25
                                                                }, ("TURBOPACK compile-time value", void 0)),
                                                                item.icon === "ph ph-headset" ? t("header.callCenter") : t("header.liveChat")
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                                            lineNumber: 352,
                                                            columnNumber: 23
                                                        }, ("TURBOPACK compile-time value", void 0))
                                                    }, index, false, {
                                                        fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                                        lineNumber: 351,
                                                        columnNumber: 21
                                                    }, ("TURBOPACK compile-time value", void 0)))
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                                lineNumber: 349,
                                                columnNumber: 17
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                        lineNumber: 345,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                        className: "border-right-item d-lg-none",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            href: "/become-seller",
                                            className: "text-white text-sm py-8 flex-align gap-6",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "icon text-md d-flex",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                        className: "ph-fill ph-storefront"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                                        lineNumber: 371,
                                                        columnNumber: 21
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                                    lineNumber: 370,
                                                    columnNumber: 19
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "hover-text-decoration-underline",
                                                    children: t("header.becomeSeller")
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                                    lineNumber: 373,
                                                    columnNumber: 19
                                                }, ("TURBOPACK compile-time value", void 0))
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                            lineNumber: 366,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0))
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                        lineNumber: 365,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                        className: "border-right-item",
                                        children: user ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "dropdown",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                    href: "#",
                                                    className: "text-white text-sm py-8 flex-align gap-6 dropdown-toggle",
                                                    "data-bs-toggle": "dropdown",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "icon text-md d-flex align-items-center",
                                                            children: (user === null || user === void 0 ? void 0 : user.picture) || (user === null || user === void 0 ? void 0 : (_user_customer = user.customer) === null || _user_customer === void 0 ? void 0 : _user_customer.profile_image) ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                                src: (user === null || user === void 0 ? void 0 : user.picture) || (user === null || user === void 0 ? void 0 : (_user_customer1 = user.customer) === null || _user_customer1 === void 0 ? void 0 : _user_customer1.profile_image),
                                                                alt: (user === null || user === void 0 ? void 0 : user.name) || (user === null || user === void 0 ? void 0 : (_user_customer2 = user.customer) === null || _user_customer2 === void 0 ? void 0 : _user_customer2.name) || user.username,
                                                                referrerPolicy: "no-referrer",
                                                                style: {
                                                                    width: 22,
                                                                    height: 22,
                                                                    borderRadius: "50%",
                                                                    objectFit: "cover"
                                                                }
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                                                lineNumber: 388,
                                                                columnNumber: 27
                                                            }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                                className: "ph ph-user-circle"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                                                lineNumber: 395,
                                                                columnNumber: 27
                                                            }, ("TURBOPACK compile-time value", void 0))
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                                            lineNumber: 386,
                                                            columnNumber: 23
                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "hover-text-decoration-underline",
                                                            children: (user === null || user === void 0 ? void 0 : user.name) || (user === null || user === void 0 ? void 0 : (_user_customer3 = user.customer) === null || _user_customer3 === void 0 ? void 0 : _user_customer3.name) || user.username
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                                            lineNumber: 398,
                                                            columnNumber: 23
                                                        }, ("TURBOPACK compile-time value", void 0))
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                                    lineNumber: 381,
                                                    columnNumber: 21
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                                    className: "dropdown-menu",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                                className: "dropdown-item",
                                                                href: "/dashboard",
                                                                children: t("header.dashboard")
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                                                lineNumber: 404,
                                                                columnNumber: 25
                                                            }, ("TURBOPACK compile-time value", void 0))
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                                            lineNumber: 403,
                                                            columnNumber: 23
                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                className: "dropdown-item",
                                                                onClick: logout,
                                                                children: t("header.logout")
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                                                lineNumber: 409,
                                                                columnNumber: 25
                                                            }, ("TURBOPACK compile-time value", void 0))
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                                            lineNumber: 408,
                                                            columnNumber: 23
                                                        }, ("TURBOPACK compile-time value", void 0))
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                                    lineNumber: 402,
                                                    columnNumber: 21
                                                }, ("TURBOPACK compile-time value", void 0))
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                            lineNumber: 380,
                                            columnNumber: 19
                                        }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            href: "/login",
                                            className: "text-white text-sm py-8 flex-align gap-6",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "icon text-md d-flex",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                        className: "ph ph-user-circle"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                                        lineNumber: 421,
                                                        columnNumber: 23
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                                    lineNumber: 420,
                                                    columnNumber: 21
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "hover-text-decoration-underline",
                                                    children: t("header.loginRegister")
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                                    lineNumber: 423,
                                                    columnNumber: 21
                                                }, ("TURBOPACK compile-time value", void 0))
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                            lineNumber: 416,
                                            columnNumber: 19
                                        }, ("TURBOPACK compile-time value", void 0))
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                        lineNumber: 378,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                        className: "border-right-item",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex-align gap-4 py-8",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    onClick: ()=>changeLanguage("en"),
                                                    className: "text-sm px-6 py-2 rounded ".concat(!((_i18n_language = i18n.language) === null || _i18n_language === void 0 ? void 0 : _i18n_language.startsWith("bn")) ? "text-white fw-bold" : "text-white opacity-75"),
                                                    style: {
                                                        background: "none",
                                                        border: !((_i18n_language1 = i18n.language) === null || _i18n_language1 === void 0 ? void 0 : _i18n_language1.startsWith("bn")) ? "1px solid rgba(255,255,255,0.6)" : "none",
                                                        cursor: "pointer",
                                                        borderRadius: "4px"
                                                    },
                                                    children: t("language.english")
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                                    lineNumber: 432,
                                                    columnNumber: 19
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-white opacity-50",
                                                    children: "|"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                                    lineNumber: 439,
                                                    columnNumber: 19
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    onClick: ()=>changeLanguage("bn"),
                                                    className: "text-sm px-6 py-2 rounded ".concat(((_i18n_language2 = i18n.language) === null || _i18n_language2 === void 0 ? void 0 : _i18n_language2.startsWith("bn")) ? "text-white fw-bold" : "text-white opacity-75"),
                                                    style: {
                                                        background: "none",
                                                        border: ((_i18n_language3 = i18n.language) === null || _i18n_language3 === void 0 ? void 0 : _i18n_language3.startsWith("bn")) ? "1px solid rgba(255,255,255,0.6)" : "none",
                                                        cursor: "pointer",
                                                        borderRadius: "4px"
                                                    },
                                                    children: t("language.bengali")
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                                    lineNumber: 440,
                                                    columnNumber: 19
                                                }, ("TURBOPACK compile-time value", void 0))
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                            lineNumber: 431,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0))
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                        lineNumber: 430,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                lineNumber: 344,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/Header/HeaderOne.jsx",
                        lineNumber: 330,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0))
                }, void 0, false, {
                    fileName: "[project]/src/components/Header/HeaderOne.jsx",
                    lineNumber: 329,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/src/components/Header/HeaderOne.jsx",
                lineNumber: 328,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                className: "market-header",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "market-header__row",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            className: "market-header__mobile-menu",
                            onClick: handleMenuToggle,
                            "aria-label": "Open menu",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(MarketIcon, {
                                kind: "menu"
                            }, void 0, false, {
                                fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                lineNumber: 458,
                                columnNumber: 108
                            }, ("TURBOPACK compile-time value", void 0))
                        }, void 0, false, {
                            fileName: "[project]/src/components/Header/HeaderOne.jsx",
                            lineNumber: 458,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            href: "/",
                            className: "market-header__brand",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                    src: "/assets/images/logo/sobarbazarbd-brand.png",
                                    alt: "SobarbazarBD — Trade with trust",
                                    width: "68",
                                    height: "68"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                    lineNumber: 460,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: [
                                        "Sobarbazar",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: "BD"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                            lineNumber: 461,
                                            columnNumber: 29
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                            children: "Trade with trust"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                            lineNumber: 461,
                                            columnNumber: 44
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                    lineNumber: 461,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/Header/HeaderOne.jsx",
                            lineNumber: 459,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "market-header__delivery",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(MarketIcon, {
                                    kind: "pin"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                    lineNumber: 463,
                                    columnNumber: 52
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                            children: "Deliver to"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                            lineNumber: 463,
                                            columnNumber: 83
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                            children: "Bangladesh"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                            lineNumber: 463,
                                            columnNumber: 108
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                    lineNumber: 463,
                                    columnNumber: 77
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/Header/HeaderOne.jsx",
                            lineNumber: 463,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                            className: "market-header__search",
                            onSubmit: handleHeaderSearchSubmit,
                            role: "search",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                    "aria-label": "Search category",
                                    value: searchCategory,
                                    onChange: (e)=>setSearchCategory(e.target.value),
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                            value: "",
                                            children: "All"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                            lineNumber: 466,
                                            columnNumber: 15
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        categoriesFromApi.map((cat)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                value: cat.id,
                                                children: cat.name
                                            }, cat.id, false, {
                                                fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                                lineNumber: 467,
                                                columnNumber: 45
                                            }, ("TURBOPACK compile-time value", void 0)))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                    lineNumber: 465,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                    "aria-label": "Search products",
                                    placeholder: "Search SobarbazarBD",
                                    value: headerSearch,
                                    onChange: (e)=>setHeaderSearch(e.target.value)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                    lineNumber: 469,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "submit",
                                    "aria-label": "Search",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(MarketIcon, {
                                        kind: "search"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                        lineNumber: 470,
                                        columnNumber: 55
                                    }, ("TURBOPACK compile-time value", void 0))
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                    lineNumber: 470,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/Header/HeaderOne.jsx",
                            lineNumber: 464,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                            className: "market-header__language",
                            "aria-label": "Language",
                            value: ((_i18n_language4 = i18n.language) === null || _i18n_language4 === void 0 ? void 0 : _i18n_language4.startsWith("bn")) ? "bn" : "en",
                            onChange: (e)=>changeLanguage(e.target.value),
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                    value: "en",
                                    children: "🇧🇩 EN"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                    lineNumber: 472,
                                    columnNumber: 178
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                    value: "bn",
                                    children: "বাংলা"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                    lineNumber: 472,
                                    columnNumber: 213
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/Header/HeaderOne.jsx",
                            lineNumber: 472,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "market-header__account",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    href: user ? "/dashboard" : "/login",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                            children: user ? "Hello, ".concat((user === null || user === void 0 ? void 0 : user.name) || (user === null || user === void 0 ? void 0 : (_user_customer4 = user.customer) === null || _user_customer4 === void 0 ? void 0 : _user_customer4.name) || user.username || "there") : "Hello, sign in"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                            lineNumber: 474,
                                            columnNumber: 57
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                            children: [
                                                "Account ",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                    className: "ph ph-caret-down"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                                    lineNumber: 474,
                                                    columnNumber: 190
                                                }, ("TURBOPACK compile-time value", void 0))
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                            lineNumber: 474,
                                            columnNumber: 174
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                    lineNumber: 474,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0)),
                                user && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "market-header__account-menu",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            href: "/dashboard",
                                            children: "My dashboard"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                            lineNumber: 475,
                                            columnNumber: 67
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            href: "/wishlist",
                                            children: "My wishlist"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                            lineNumber: 475,
                                            columnNumber: 110
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            onClick: logout,
                                            children: "Sign out"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                            lineNumber: 475,
                                            columnNumber: 151
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                    lineNumber: 475,
                                    columnNumber: 22
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/Header/HeaderOne.jsx",
                            lineNumber: 473,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            className: "market-header__orders",
                            href: user ? "/dashboard" : "/login",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                    children: "Your"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                    lineNumber: 477,
                                    columnNumber: 89
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                    children: "Orders"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                    lineNumber: 477,
                                    columnNumber: 108
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/Header/HeaderOne.jsx",
                            lineNumber: 477,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            className: "market-header__cart",
                            onClick: openSidebar,
                            "aria-label": "Open cart, ".concat(cartCount, " items"),
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(MarketIcon, {
                                            kind: "cart"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                            lineNumber: 478,
                                            columnNumber: 124
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                            children: cartCount
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                            lineNumber: 478,
                                            columnNumber: 150
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                    lineNumber: 478,
                                    columnNumber: 118
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                    children: "Cart"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                    lineNumber: 478,
                                    columnNumber: 175
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/Header/HeaderOne.jsx",
                            lineNumber: 478,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/Header/HeaderOne.jsx",
                    lineNumber: 457,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/src/components/Header/HeaderOne.jsx",
                lineNumber: 456,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    minHeight: navigationHeight || undefined
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                    ref: navigationRef,
                    className: "header market-navigation bg-white border-bottom border-gray-100 ".concat(scroll && "fixed-header"),
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "container container-lg",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                            className: "header-inner d-flex justify-content-between gap-8",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex-align menu-category-wrapper",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "header-menu d-lg-block d-none",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                            className: "nav-menu flex-align ",
                                            children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Header$2f$data$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["navigation"].filter((item)=>!item.mobileOnly).map((item, index)=>{
                                                // Check if item has mega menu
                                                const hasMegaMenu = item.hasMegaMenu;
                                                // Identify items that should not have dropdown
                                                const noDropdownItems = [
                                                    'Home',
                                                    'All Product',
                                                    'Store',
                                                    'Contact us',
                                                    'Contact Us'
                                                ];
                                                const hasDropdown = item.submenu && !noDropdownItems.includes(item.title);
                                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                    className: "on-hover-item nav-menu__item ".concat(hasDropdown || hasMegaMenu ? 'has-submenu' : ''),
                                                    children: [
                                                        item.badge && renderBadge(item.badge),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                            href: item.path,
                                                            className: "nav-menu__link ".concat(isActivePath(item.path) && "activePage"),
                                                            children: item.titleKey ? t(item.titleKey, {
                                                                defaultValue: item.title
                                                            }) : item.title
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                                            lineNumber: 508,
                                                            columnNumber: 25
                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                        hasMegaMenu && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "on-hover-dropdown common-dropdown mega-menu-dropdown",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "mega-menu-content",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "mega-menu-header",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                                                className: "mega-menu-title",
                                                                                children: t("header.ourStores")
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                                                                lineNumber: 518,
                                                                                columnNumber: 33
                                                                            }, ("TURBOPACK compile-time value", void 0)),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                className: "mega-menu-search",
                                                                                children: [
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                                        type: "text",
                                                                                        className: "mega-menu-search-input",
                                                                                        placeholder: t("header.searchStores"),
                                                                                        value: storeSearchQuery,
                                                                                        onChange: (e)=>setStoreSearchQuery(e.target.value),
                                                                                        suppressHydrationWarning: true
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                                                                        lineNumber: 520,
                                                                                        columnNumber: 35
                                                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                                                        className: "ph ph-magnifying-glass mega-menu-search-icon"
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                                                                        lineNumber: 528,
                                                                                        columnNumber: 35
                                                                                    }, ("TURBOPACK compile-time value", void 0))
                                                                                ]
                                                                            }, void 0, true, {
                                                                                fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                                                                lineNumber: 519,
                                                                                columnNumber: 33
                                                                            }, ("TURBOPACK compile-time value", void 0)),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                                                href: "/vendor",
                                                                                className: "view-all-link",
                                                                                children: [
                                                                                    t("header.viewAllStores"),
                                                                                    " ",
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                                                        className: "ph ph-arrow-right"
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                                                                        lineNumber: 531,
                                                                                        columnNumber: 63
                                                                                    }, ("TURBOPACK compile-time value", void 0))
                                                                                ]
                                                                            }, void 0, true, {
                                                                                fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                                                                lineNumber: 530,
                                                                                columnNumber: 33
                                                                            }, ("TURBOPACK compile-time value", void 0))
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                                                        lineNumber: 517,
                                                                        columnNumber: 31
                                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                                    storesLoading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "mega-menu-loading",
                                                                        children: t("header.loadingStores")
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                                                        lineNumber: 535,
                                                                        columnNumber: 33
                                                                    }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "mega-menu-stores",
                                                                        children: [
                                                                            (storeSearchQuery === '' || 'RAKAMARI'.toLowerCase().includes(storeSearchQuery.toLowerCase()) || 'Exclusive Store'.toLowerCase().includes(storeSearchQuery.toLowerCase())) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                                                href: "/rokomari",
                                                                                className: "mega-menu-store-item mega-menu-store-item--featured",
                                                                                onClick: closeAllMenus,
                                                                                children: [
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                        className: "store-logo",
                                                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                            className: "store-logo-placeholder store-logo-rakamari",
                                                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                                                                className: "ph-fill ph-storefront"
                                                                                            }, void 0, false, {
                                                                                                fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                                                                                lineNumber: 550,
                                                                                                columnNumber: 43
                                                                                            }, ("TURBOPACK compile-time value", void 0))
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                                                                            lineNumber: 549,
                                                                                            columnNumber: 41
                                                                                        }, ("TURBOPACK compile-time value", void 0))
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                                                                        lineNumber: 548,
                                                                                        columnNumber: 39
                                                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                        className: "store-info",
                                                                                        children: [
                                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                                                                className: "store-name",
                                                                                                children: "RAKAMARI"
                                                                                            }, void 0, false, {
                                                                                                fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                                                                                lineNumber: 554,
                                                                                                columnNumber: 41
                                                                                            }, ("TURBOPACK compile-time value", void 0)),
                                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                                                className: "store-location",
                                                                                                children: t("header.exclusiveStore")
                                                                                            }, void 0, false, {
                                                                                                fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                                                                                lineNumber: 555,
                                                                                                columnNumber: 41
                                                                                            }, ("TURBOPACK compile-time value", void 0))
                                                                                        ]
                                                                                    }, void 0, true, {
                                                                                        fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                                                                        lineNumber: 553,
                                                                                        columnNumber: 39
                                                                                    }, ("TURBOPACK compile-time value", void 0))
                                                                                ]
                                                                            }, void 0, true, {
                                                                                fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                                                                lineNumber: 543,
                                                                                columnNumber: 37
                                                                            }, ("TURBOPACK compile-time value", void 0)),
                                                                            filteredStores.slice(0, 11).map((store)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                                                    href: "/shop?store=".concat(store.id),
                                                                                    className: "mega-menu-store-item",
                                                                                    onClick: closeAllMenus,
                                                                                    children: [
                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                            className: "store-logo",
                                                                                            children: store.logo ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                                                                src: store.logo,
                                                                                                alt: store.name
                                                                                            }, void 0, false, {
                                                                                                fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                                                                                lineNumber: 570,
                                                                                                columnNumber: 43
                                                                                            }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                                className: "store-logo-placeholder",
                                                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                                                                    className: "ph-fill ph-storefront"
                                                                                                }, void 0, false, {
                                                                                                    fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                                                                                    lineNumber: 573,
                                                                                                    columnNumber: 45
                                                                                                }, ("TURBOPACK compile-time value", void 0))
                                                                                            }, void 0, false, {
                                                                                                fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                                                                                lineNumber: 572,
                                                                                                columnNumber: 43
                                                                                            }, ("TURBOPACK compile-time value", void 0))
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                                                                            lineNumber: 568,
                                                                                            columnNumber: 39
                                                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                            className: "store-info",
                                                                                            children: [
                                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                                                                    className: "store-name",
                                                                                                    children: store.name
                                                                                                }, void 0, false, {
                                                                                                    fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                                                                                    lineNumber: 578,
                                                                                                    columnNumber: 41
                                                                                                }, ("TURBOPACK compile-time value", void 0)),
                                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                                                    className: "store-location",
                                                                                                    children: store.city || 'Dhaka'
                                                                                                }, void 0, false, {
                                                                                                    fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                                                                                    lineNumber: 579,
                                                                                                    columnNumber: 41
                                                                                                }, ("TURBOPACK compile-time value", void 0))
                                                                                            ]
                                                                                        }, void 0, true, {
                                                                                            fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                                                                            lineNumber: 577,
                                                                                            columnNumber: 39
                                                                                        }, ("TURBOPACK compile-time value", void 0))
                                                                                    ]
                                                                                }, store.id, true, {
                                                                                    fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                                                                    lineNumber: 562,
                                                                                    columnNumber: 37
                                                                                }, ("TURBOPACK compile-time value", void 0))),
                                                                            filteredStores.length === 0 && storeSearchQuery !== '' && !(storeSearchQuery === '' || 'RAKAMARI'.toLowerCase().includes(storeSearchQuery.toLowerCase()) || 'Exclusive Store'.toLowerCase().includes(storeSearchQuery.toLowerCase())) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                className: "mega-menu-no-results",
                                                                                children: [
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                                                        className: "ph ph-magnifying-glass"
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                                                                        lineNumber: 592,
                                                                                        columnNumber: 39
                                                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                                        children: [
                                                                                            t("header.noStoresFound"),
                                                                                            ' "',
                                                                                            storeSearchQuery,
                                                                                            '"'
                                                                                        ]
                                                                                    }, void 0, true, {
                                                                                        fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                                                                        lineNumber: 593,
                                                                                        columnNumber: 39
                                                                                    }, ("TURBOPACK compile-time value", void 0))
                                                                                ]
                                                                            }, void 0, true, {
                                                                                fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                                                                lineNumber: 591,
                                                                                columnNumber: 37
                                                                            }, ("TURBOPACK compile-time value", void 0))
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                                                        lineNumber: 537,
                                                                        columnNumber: 33
                                                                    }, ("TURBOPACK compile-time value", void 0))
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                                                lineNumber: 516,
                                                                columnNumber: 29
                                                            }, ("TURBOPACK compile-time value", void 0))
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                                            lineNumber: 515,
                                                            columnNumber: 27
                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                        hasDropdown && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                                            className: "on-hover-dropdown common-dropdown nav-submenu scroll-sm",
                                                            children: item.submenu.map((subItem, subIndex)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                                    className: "common-dropdown__item nav-submenu__item",
                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                                        href: subItem.path,
                                                                        className: "common-dropdown__link nav-submenu__link hover-bg-neutral-100 ".concat(isActivePath(subItem.path) && "activePage"),
                                                                        children: subItem.title
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                                                        lineNumber: 605,
                                                                        columnNumber: 33
                                                                    }, ("TURBOPACK compile-time value", void 0))
                                                                }, subIndex, false, {
                                                                    fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                                                    lineNumber: 604,
                                                                    columnNumber: 31
                                                                }, ("TURBOPACK compile-time value", void 0)))
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                                            lineNumber: 602,
                                                            columnNumber: 27
                                                        }, ("TURBOPACK compile-time value", void 0))
                                                    ]
                                                }, index, true, {
                                                    fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                                    lineNumber: 506,
                                                    columnNumber: 23
                                                }, ("TURBOPACK compile-time value", void 0));
                                            })
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                            lineNumber: 497,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0))
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                        lineNumber: 495,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0))
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                    lineNumber: 493,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "header-right flex-align gap-8",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            href: "/become-seller",
                                            className: "become-seller-nav-btn d-lg-flex d-none",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                    className: "ph-fill ph-storefront"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                                    lineNumber: 632,
                                                    columnNumber: 17
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                t("header.becomeSeller")
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                            lineNumber: 628,
                                            columnNumber: 15
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                            href: (ownerInfo === null || ownerInfo === void 0 ? void 0 : ownerInfo.phone) ? "tel:".concat(ownerInfo.phone) : "tel:".concat(fallbackPhone),
                                            className: "bg-main-600 text-white p-12 h-100 hover-bg-main-800 flex-align gap-8 text-lg d-lg-flex d-none",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "d-flex text-32",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                        className: "ph ph-phone-call"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                                        lineNumber: 640,
                                                        columnNumber: 19
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                                    lineNumber: 639,
                                                    columnNumber: 17
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                (ownerInfo === null || ownerInfo === void 0 ? void 0 : ownerInfo.phone) ? ownerInfo.phone : !showFallback ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    style: {
                                                        display: "inline-block",
                                                        width: 120,
                                                        height: 16,
                                                        background: "#eee",
                                                        borderRadius: 6
                                                    }
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                                    lineNumber: 645,
                                                    columnNumber: 19
                                                }, ("TURBOPACK compile-time value", void 0)) : fallbackPhone
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                            lineNumber: 635,
                                            columnNumber: 15
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "me-16 d-lg-none d-block",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex-align flex-wrap gap-12",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        onClick: handleSearchToggle,
                                                        type: "button",
                                                        className: "search-icon flex-align d-lg-none d-flex gap-4 item-hover",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "text-2xl text-gray-700 d-flex position-relative item-hover__text",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                                className: "ph ph-magnifying-glass"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                                                lineNumber: 658,
                                                                columnNumber: 23
                                                            }, ("TURBOPACK compile-time value", void 0))
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                                            lineNumber: 657,
                                                            columnNumber: 21
                                                        }, ("TURBOPACK compile-time value", void 0))
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                                        lineNumber: 652,
                                                        columnNumber: 19
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                        href: "/wishlist",
                                                        className: "flex-align gap-4 item-hover",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "text-2xl text-gray-700 d-flex position-relative me-6 mt-6 item-hover__text",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                                    className: "ph ph-heart"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                                                    lineNumber: 666,
                                                                    columnNumber: 23
                                                                }, ("TURBOPACK compile-time value", void 0))
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                                                lineNumber: 665,
                                                                columnNumber: 21
                                                            }, ("TURBOPACK compile-time value", void 0)),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "text-md text-gray-500 item-hover__text d-none d-lg-flex",
                                                                children: t("header.wishlist")
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                                                lineNumber: 668,
                                                                columnNumber: 21
                                                            }, ("TURBOPACK compile-time value", void 0))
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                                        lineNumber: 661,
                                                        columnNumber: 19
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        type: "button",
                                                        onClick: openSidebar,
                                                        className: "flex-align gap-4 item-hover",
                                                        style: {
                                                            background: 'none',
                                                            border: 'none',
                                                            cursor: 'pointer',
                                                            padding: 0
                                                        },
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "text-2xl text-gray-700 d-flex position-relative me-6 mt-6 item-hover__text",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                                        className: "ph ph-shopping-cart-simple"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                                                        lineNumber: 674,
                                                                        columnNumber: 23
                                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                                    cartCount > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "w-16 h-16 flex-center rounded-circle bg-main-600 text-white text-xs position-absolute top-n6 end-n4",
                                                                        children: cartCount
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                                                        lineNumber: 676,
                                                                        columnNumber: 25
                                                                    }, ("TURBOPACK compile-time value", void 0))
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                                                lineNumber: 673,
                                                                columnNumber: 21
                                                            }, ("TURBOPACK compile-time value", void 0)),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "text-md text-gray-500 item-hover__text d-none d-lg-flex",
                                                                children: t("header.cart")
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                                                lineNumber: 681,
                                                                columnNumber: 21
                                                            }, ("TURBOPACK compile-time value", void 0))
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                                        lineNumber: 672,
                                                        columnNumber: 19
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                                lineNumber: 651,
                                                columnNumber: 17
                                            }, ("TURBOPACK compile-time value", void 0))
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                            lineNumber: 650,
                                            columnNumber: 15
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            onClick: handleMenuToggle,
                                            type: "button",
                                            className: "toggle-mobileMenu d-lg-none ms-3n text-gray-800 text-4xl d-flex",
                                            children: [
                                                " ",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                    className: "ph ph-list"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                                    lineNumber: 693,
                                                    columnNumber: 17
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                " "
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                            lineNumber: 687,
                                            columnNumber: 15
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                    lineNumber: 627,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/Header/HeaderOne.jsx",
                            lineNumber: 492,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0))
                    }, void 0, false, {
                        fileName: "[project]/src/components/Header/HeaderOne.jsx",
                        lineNumber: 491,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0))
                }, void 0, false, {
                    fileName: "[project]/src/components/Header/HeaderOne.jsx",
                    lineNumber: 485,
                    columnNumber: 7
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/src/components/Header/HeaderOne.jsx",
                lineNumber: 484,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mobile-bottom-nav d-lg-none",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mobile-bottom-nav__inner",
                    children: [
                        {
                            href: "/",
                            icon: "ph-house",
                            iconFill: "ph-fill ph-house",
                            labelKey: "mobileNav.home"
                        },
                        {
                            href: "/shop",
                            icon: "ph-storefront",
                            iconFill: "ph-fill ph-storefront",
                            labelKey: "mobileNav.shop"
                        },
                        {
                            href: null,
                            icon: "ph-shopping-cart-simple",
                            iconFill: "ph-fill ph-shopping-cart-simple",
                            labelKey: "mobileNav.cart",
                            isCart: true
                        },
                        {
                            href: "/wishlist",
                            icon: "ph-heart",
                            iconFill: "ph-fill ph-heart",
                            labelKey: "mobileNav.wishlist"
                        },
                        {
                            href: "/dashboard",
                            icon: "ph-user-circle",
                            iconFill: "ph-fill ph-user-circle",
                            labelKey: "mobileNav.account"
                        }
                    ].map((item)=>{
                        const isActive = item.href && pathname === item.href;
                        const label = t(item.labelKey);
                        if (item.isCart) {
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: openSidebar,
                                className: "mobile-bottom-nav__item mobile-bottom-nav__item--cart",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "mobile-bottom-nav__cart-circle",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                className: "ph ".concat(item.iconFill)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                                lineNumber: 725,
                                                columnNumber: 21
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            cartCount > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "mobile-bottom-nav__cart-badge",
                                                children: cartCount > 99 ? "99+" : cartCount
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                                lineNumber: 727,
                                                columnNumber: 23
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                        lineNumber: 724,
                                        columnNumber: 19
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "mobile-bottom-nav__label",
                                        children: label
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                        lineNumber: 730,
                                        columnNumber: 19
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, "cart", true, {
                                fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                lineNumber: 718,
                                columnNumber: 17
                            }, ("TURBOPACK compile-time value", void 0));
                        }
                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            href: item.href,
                            className: "mobile-bottom-nav__item".concat(isActive ? " mobile-bottom-nav__item--active" : ""),
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "mobile-bottom-nav__icon",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                        className: "ph ".concat(isActive ? item.iconFill : item.icon)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                        lineNumber: 742,
                                        columnNumber: 19
                                    }, ("TURBOPACK compile-time value", void 0))
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                    lineNumber: 741,
                                    columnNumber: 17
                                }, ("TURBOPACK compile-time value", void 0)),
                                isActive && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "mobile-bottom-nav__dot"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                    lineNumber: 744,
                                    columnNumber: 30
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "mobile-bottom-nav__label",
                                    children: label
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Header/HeaderOne.jsx",
                                    lineNumber: 745,
                                    columnNumber: 17
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, item.href, true, {
                            fileName: "[project]/src/components/Header/HeaderOne.jsx",
                            lineNumber: 736,
                            columnNumber: 15
                        }, ("TURBOPACK compile-time value", void 0));
                    })
                }, void 0, false, {
                    fileName: "[project]/src/components/Header/HeaderOne.jsx",
                    lineNumber: 705,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/src/components/Header/HeaderOne.jsx",
                lineNumber: 704,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$CartSidebar$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/src/components/Header/HeaderOne.jsx",
                lineNumber: 755,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true);
};
_s(HeaderOne, "72iADWTi0j91vMm5W1013Z6BJnY=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$CartContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCart"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$AuthContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAuth"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslation"]
    ];
});
_c1 = HeaderOne;
const __TURBOPACK__default__export__ = HeaderOne;
var _c, _c1;
__turbopack_context__.k.register(_c, "MarketIcon");
__turbopack_context__.k.register(_c1, "HeaderOne");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/newsletter-art.module.css [app-client] (css module)", ((__turbopack_context__) => {

__turbopack_context__.v({
  "background": "newsletter-art-module__nTOiAG__background",
  "box": "newsletter-art-module__nTOiAG__box",
  "copy": "newsletter-art-module__nTOiAG__copy",
  "row": "newsletter-art-module__nTOiAG__row",
});
}),
"[project]/src/components/NewsletterOne.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/react-i18next/dist/es/index.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-i18next/dist/es/useTranslation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$i18nConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/i18nConfig.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$newsletter$2d$art$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__ = __turbopack_context__.i("[project]/src/components/newsletter-art.module.css [app-client] (css module)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
const NewsletterOne = ()=>{
    _s();
    const { t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslation"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "newsletter",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "container container-lg",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "newsletter-box position-relative rounded-16 flex-align gap-16 flex-wrap z-1 ".concat(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$newsletter$2d$art$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].box),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                        src: "/assets/images/banners/newsletter-products.png",
                        alt: "",
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$newsletter$2d$art$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].background,
                        loading: "lazy"
                    }, void 0, false, {
                        fileName: "[project]/src/components/NewsletterOne.jsx",
                        lineNumber: 13,
                        columnNumber: 21
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "row align-items-center ".concat(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$newsletter$2d$art$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].row),
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$newsletter$2d$art$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].copy,
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        className: "text-white mb-12",
                                        children: t("newsletter.heading")
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/NewsletterOne.jsx",
                                        lineNumber: 22,
                                        columnNumber: 33
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-white h5 mb-0",
                                        children: t("newsletter.subheading")
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/NewsletterOne.jsx",
                                        lineNumber: 25,
                                        columnNumber: 33
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                                        action: "#",
                                        className: "position-relative mt-40",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                type: "text",
                                                className: "form-control common-input rounded-pill text-white py-22 px-16 pe-144",
                                                placeholder: t("newsletter.placeholder")
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/NewsletterOne.jsx",
                                                lineNumber: 29,
                                                columnNumber: 37
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "submit",
                                                className: "btn btn-main-two rounded-pill position-absolute top-50 translate-middle-y inset-inline-end-0 me-10",
                                                children: t("newsletter.subscribe")
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/NewsletterOne.jsx",
                                                lineNumber: 34,
                                                columnNumber: 37
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/NewsletterOne.jsx",
                                        lineNumber: 28,
                                        columnNumber: 33
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/NewsletterOne.jsx",
                                lineNumber: 21,
                                columnNumber: 29
                            }, ("TURBOPACK compile-time value", void 0))
                        }, void 0, false, {
                            fileName: "[project]/src/components/NewsletterOne.jsx",
                            lineNumber: 20,
                            columnNumber: 25
                        }, ("TURBOPACK compile-time value", void 0))
                    }, void 0, false, {
                        fileName: "[project]/src/components/NewsletterOne.jsx",
                        lineNumber: 19,
                        columnNumber: 21
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/NewsletterOne.jsx",
                lineNumber: 12,
                columnNumber: 17
            }, ("TURBOPACK compile-time value", void 0))
        }, void 0, false, {
            fileName: "[project]/src/components/NewsletterOne.jsx",
            lineNumber: 11,
            columnNumber: 13
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/src/components/NewsletterOne.jsx",
        lineNumber: 10,
        columnNumber: 9
    }, ("TURBOPACK compile-time value", void 0));
};
_s(NewsletterOne, "zlIdU9EjM2llFt74AbE2KsUJXyM=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslation"]
    ];
});
_c = NewsletterOne;
const __TURBOPACK__default__export__ = NewsletterOne;
var _c;
__turbopack_context__.k.register(_c, "NewsletterOne");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/app/providers.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Providers
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$oauth$2f$google$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@react-oauth/google/dist/index.esm.js [app-client] (ecmascript)");
"use client";
;
;
;
const GOOGLE_CLIENT_ID = ("TURBOPACK compile-time value", "252419672343-dgnc76rabfbuihdavj52po80d6ct0ndj.apps.googleusercontent.com") || "252419672343-dgnc76rabfbuihdavj52po80d6ct0ndj.apps.googleusercontent.com";
function Providers(param) {
    let { children } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$oauth$2f$google$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GoogleOAuthProvider"], {
        clientId: GOOGLE_CLIENT_ID,
        children: children
    }, void 0, false, {
        fileName: "[project]/src/app/providers.jsx",
        lineNumber: 11,
        columnNumber: 5
    }, this);
}
_c = Providers;
var _c;
__turbopack_context__.k.register(_c, "Providers");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/context/ShopModeContext.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ShopModeProvider",
    ()=>ShopModeProvider,
    "default",
    ()=>__TURBOPACK__default__export__,
    "useShopMode",
    ()=>useShopMode
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
const ShopModeContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])({
    shopMode: "retail",
    setShopMode: ()=>{},
    isWholesale: false,
    isRetail: true
});
const ShopModeProvider = (param)=>{
    let { children } = param;
    _s();
    const [shopMode, setShopModeState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("retail");
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ShopModeProvider.useEffect": ()=>{
            // Get shop mode from localStorage on mount
            const savedMode = localStorage.getItem("sobarbazar_shop_type");
            if (savedMode) {
                setShopModeState(savedMode);
            }
            // Also check URL params
            const urlParams = new URLSearchParams(window.location.search);
            const modeParam = urlParams.get("mode");
            if (modeParam === "wholesale" || modeParam === "retail") {
                setShopModeState(modeParam);
                localStorage.setItem("sobarbazar_shop_type", modeParam);
            }
        }
    }["ShopModeProvider.useEffect"], []);
    const setShopMode = (mode)=>{
        setShopModeState(mode);
        localStorage.setItem("sobarbazar_shop_type", mode);
        sessionStorage.setItem("sobarbazar_shop_type", mode);
    };
    const value = {
        shopMode,
        setShopMode,
        isWholesale: shopMode === "wholesale",
        isRetail: shopMode === "retail"
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ShopModeContext.Provider, {
        value: value,
        children: children
    }, void 0, false, {
        fileName: "[project]/src/context/ShopModeContext.jsx",
        lineNumber: 44,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_s(ShopModeProvider, "EC8iJ0mMqWyasCaVZ7evdBXt/0g=");
_c = ShopModeProvider;
const useShopMode = ()=>{
    _s1();
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(ShopModeContext);
    if (!context) {
        throw new Error("useShopMode must be used within a ShopModeProvider");
    }
    return context;
};
_s1(useShopMode, "b9L3QQ+jgeyIrH0NfHrJ8nn7VMU=");
const __TURBOPACK__default__export__ = ShopModeContext;
var _c;
__turbopack_context__.k.register(_c, "ShopModeProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/context/GeolocationContext.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GeolocationProvider",
    ()=>GeolocationProvider,
    "useGeolocation",
    ()=>useGeolocation
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
const GeolocationContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])(null);
const GeolocationProvider = (param)=>{
    let { children } = param;
    _s();
    const [userLocation, setUserLocation] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [locationStatus, setLocationStatus] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("idle"); // idle | requesting | granted | denied | error
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "GeolocationProvider.useEffect": ()=>{
            try {
                const cached = localStorage.getItem("user_location");
                if (cached) {
                    const parsed = JSON.parse(cached);
                    if ((parsed === null || parsed === void 0 ? void 0 : parsed.lat) && (parsed === null || parsed === void 0 ? void 0 : parsed.lng)) {
                        setUserLocation(parsed);
                        setLocationStatus("granted");
                    }
                }
            } catch (e) {}
        }
    }["GeolocationProvider.useEffect"], []);
    const requestLocation = ()=>{
        if (!navigator.geolocation) {
            setLocationStatus("error");
            return;
        }
        setLocationStatus("requesting");
        navigator.geolocation.getCurrentPosition((pos)=>{
            const loc = {
                lat: pos.coords.latitude,
                lng: pos.coords.longitude
            };
            setUserLocation(loc);
            setLocationStatus("granted");
            try {
                localStorage.setItem("user_location", JSON.stringify(loc));
            } catch (e) {}
        }, ()=>{
            setLocationStatus("denied");
        }, {
            timeout: 10000
        });
    };
    const clearLocation = ()=>{
        setUserLocation(null);
        setLocationStatus("idle");
        try {
            localStorage.removeItem("user_location");
        } catch (e) {}
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(GeolocationContext.Provider, {
        value: {
            userLocation,
            locationStatus,
            requestLocation,
            clearLocation
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/src/context/GeolocationContext.jsx",
        lineNumber: 55,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_s(GeolocationProvider, "SuXVz32CsBZK9JlWvqYGSKEPeQg=");
_c = GeolocationProvider;
const useGeolocation = ()=>{
    _s1();
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(GeolocationContext);
    if (!context) throw new Error("useGeolocation must be used within GeolocationProvider");
    return context;
};
_s1(useGeolocation, "b9L3QQ+jgeyIrH0NfHrJ8nn7VMU=");
var _c;
__turbopack_context__.k.register(_c, "GeolocationProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/Footer/data/footerConfig.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "footerConfig",
    ()=>footerConfig
]);
const footerConfig = {
    companyInfo: {
        logo: {
            src: "/assets/images/logo/logo.png",
            alt: "Sobarbazar BD"
        },
        description: "SobarbazarBD is an online shopping marketplace connecting customers with trusted sellers across Bangladesh.",
        address: {
            icon: "ph-fill ph-map-pin",
            text: "Uttara 12 No Sector, Dhaka"
        },
        phones: [
            {
                number: "+880 1348-080750",
                href: "tel:+8801348080750"
            },
            {
                number: "01978975584",
                href: "tel:+8801978975584"
            },
            {
                number: "01540578869",
                href: "tel:+8801540578869"
            }
        ],
        whatsapp: {
            number: "+880 1348-080750",
            href: "https://wa.me/8801348080750"
        },
        email: {
            address: "support24@Sobarbazarbd.com",
            href: "mailto:support24@Sobarbazarbd.com"
        }
    },
    informationLinks: [
        {
            text: "About Us",
            textKey: "footer.aboutUs",
            href: "/about-us"
        },
        {
            text: "Become a Vendor",
            textKey: "footer.becomeVendor",
            href: "/become-seller"
        },
        {
            text: "Our Vendors",
            textKey: "footer.ourVendors",
            href: "/vendor"
        },
        {
            text: "Blog",
            textKey: "footer.blog",
            href: "/blog"
        },
        {
            text: "Contact Us",
            textKey: "footer.contactUs",
            href: "/contact"
        }
    ],
    customerSupport: [
        {
            text: "Help Center",
            textKey: "footer.helpCenter",
            href: "/contact"
        },
        {
            text: "Contact Us",
            textKey: "footer.contactUs",
            href: "/contact"
        },
        {
            text: "Return Policy",
            textKey: "footer.returnPolicy",
            href: "/return-policy"
        },
        {
            text: "Privacy Policy",
            textKey: "footer.privacyPolicy",
            href: "/privacy-policy"
        },
        {
            text: "Terms & Conditions",
            textKey: "footer.termsConditions",
            href: "/terms-conditions"
        },
        {
            text: "Online Shopping",
            textKey: "footer.onlineShopping",
            href: "/shop"
        }
    ],
    myAccount: [
        {
            text: "My Account",
            textKey: "footer.myAccount",
            href: "/dashboard"
        },
        {
            text: "Order History",
            textKey: "footer.orderHistory",
            href: "/dashboard"
        },
        {
            text: "Shopping Cart",
            textKey: "footer.shoppingCart",
            href: "/cart"
        },
        {
            text: "Wishlist",
            textKey: "footer.wishlist",
            href: "/wishlist"
        },
        {
            text: "Login",
            textKey: "footer.login",
            href: "/login"
        },
        {
            text: "Sign Up",
            textKey: "footer.signUp",
            href: "/signup"
        }
    ],
    policies: [
        {
            text: "Privacy Policy",
            textKey: "footer.privacyPolicy",
            href: "/privacy-policy"
        },
        {
            text: "Terms & Conditions",
            textKey: "footer.termsConditions",
            href: "/terms-conditions"
        },
        {
            text: "Return Policy",
            textKey: "footer.returnPolicy",
            href: "/return-policy"
        },
        {
            text: "Vendor Policy",
            textKey: "footer.vendorPolicy",
            href: "/become-seller"
        }
    ],
    mobileApps: {
        title: "Shop on The Go",
        description: "The SobarbazarBD app is available. Get it now",
        appStores: [
            {
                name: "Apple Store",
                href: "https://www.apple.com/store",
                image: "/assets/images/thumbs/store-img1.png"
            },
            {
                name: "Google Play",
                href: "https://play.google.com/store/apps?hl=en",
                image: "/assets/images/thumbs/store-img2.png"
            }
        ]
    },
    socialLinks: [
        {
            platform: "Facebook",
            href: "https://www.facebook.com/profile.php?id=61586641418255",
            icon: "ph-fill ph-facebook-logo"
        },
        {
            platform: "Instagram",
            href: "https://www.instagram.com/sobarbazarbd/",
            icon: "ph-fill ph-instagram-logo"
        }
    ],
    backgroundImage: "/assets/images/bg/body-bottom-bg.png"
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/Footer/FooterOne.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/styled-jsx/style.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Footer$2f$data$2f$footerConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Footer/data/footerConfig.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$NavFooterProvider$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/NavFooterProvider.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/react-i18next/dist/es/index.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-i18next/dist/es/useTranslation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$i18nConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/i18nConfig.js [app-client] (ecmascript)");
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
const FooterOne = ()=>{
    _s();
    const { t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslation"])();
    const navFooter = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$NavFooterProvider$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["NavFooterContext"]);
    var _navFooter_ownerInfo;
    const owner = (_navFooter_ownerInfo = navFooter === null || navFooter === void 0 ? void 0 : navFooter.ownerInfo) !== null && _navFooter_ownerInfo !== void 0 ? _navFooter_ownerInfo : null;
    // show skeleton briefly then fall back
    const [showFallback, setShowFallback] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "FooterOne.useEffect": ()=>{
            const t = setTimeout({
                "FooterOne.useEffect.t": ()=>setShowFallback(true)
            }["FooterOne.useEffect.t"], 700);
            return ({
                "FooterOne.useEffect": ()=>clearTimeout(t)
            })["FooterOne.useEffect"];
        }
    }["FooterOne.useEffect"], []);
    var _owner_logo;
    const companyLogo = (_owner_logo = owner === null || owner === void 0 ? void 0 : owner.logo) !== null && _owner_logo !== void 0 ? _owner_logo : __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Footer$2f$data$2f$footerConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["footerConfig"].companyInfo.logo.src;
    var _owner_owner_name;
    const companyAlt = (_owner_owner_name = owner === null || owner === void 0 ? void 0 : owner.owner_name) !== null && _owner_owner_name !== void 0 ? _owner_owner_name : __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Footer$2f$data$2f$footerConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["footerConfig"].companyInfo.logo.alt;
    const description = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Footer$2f$data$2f$footerConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["footerConfig"].companyInfo.description;
    var _owner_business_address;
    const addressText = (_owner_business_address = owner === null || owner === void 0 ? void 0 : owner.business_address) !== null && _owner_business_address !== void 0 ? _owner_business_address : __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Footer$2f$data$2f$footerConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["footerConfig"].companyInfo.address.text;
    const phones = owner ? [
        {
            number: owner.phone,
            href: "tel:".concat(owner.phone)
        }
    ] : __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Footer$2f$data$2f$footerConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["footerConfig"].companyInfo.phones;
    const email = owner ? {
        address: owner.support_email,
        href: "mailto:".concat(owner.support_email)
    } : __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Footer$2f$data$2f$footerConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["footerConfig"].companyInfo.email;
    const socialLinks = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Footer$2f$data$2f$footerConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["footerConfig"].socialLinks;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("footer", {
        className: "jsx-97634de14f864c20" + " " + 'footer py-120',
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "jsx-97634de14f864c20" + " " + 'container container-lg',
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "jsx-97634de14f864c20" + " " + 'footer-item-wrapper footer-responsive-grid',
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "jsx-97634de14f864c20" + " " + 'footer-item footer-item--company',
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "jsx-97634de14f864c20" + " " + 'footer-item__logo',
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        href: "/",
                                        children: (owner === null || owner === void 0 ? void 0 : owner.logo) ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                            src: owner.logo,
                                            alt: companyAlt,
                                            className: "jsx-97634de14f864c20"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/Footer/FooterOne.jsx",
                                            lineNumber: 37,
                                            columnNumber: 19
                                        }, ("TURBOPACK compile-time value", void 0)) : !showFallback ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            style: {
                                                width: 160,
                                                height: 48,
                                                background: "#eee",
                                                borderRadius: 8
                                            },
                                            className: "jsx-97634de14f864c20"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/Footer/FooterOne.jsx",
                                            lineNumber: 39,
                                            columnNumber: 19
                                        }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                            src: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Footer$2f$data$2f$footerConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["footerConfig"].companyInfo.logo.src,
                                            alt: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Footer$2f$data$2f$footerConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["footerConfig"].companyInfo.logo.alt,
                                            className: "jsx-97634de14f864c20"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/Footer/FooterOne.jsx",
                                            lineNumber: 41,
                                            columnNumber: 19
                                        }, ("TURBOPACK compile-time value", void 0))
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Footer/FooterOne.jsx",
                                        lineNumber: 35,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0))
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Footer/FooterOne.jsx",
                                    lineNumber: 34,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "jsx-97634de14f864c20" + " " + 'mb-24',
                                    children: description
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Footer/FooterOne.jsx",
                                    lineNumber: 45,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "jsx-97634de14f864c20" + " " + 'flex-align gap-16 mb-16',
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "jsx-97634de14f864c20" + " " + 'w-32 h-32 flex-center rounded-circle bg-main-600 text-white text-md flex-shrink-0',
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                className: "jsx-97634de14f864c20" + " " + 'ph-fill ph-map-pin'
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Footer/FooterOne.jsx",
                                                lineNumber: 50,
                                                columnNumber: 17
                                            }, ("TURBOPACK compile-time value", void 0))
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/Footer/FooterOne.jsx",
                                            lineNumber: 49,
                                            columnNumber: 15
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "jsx-97634de14f864c20" + " " + 'text-md text-gray-900 ',
                                            children: (owner === null || owner === void 0 ? void 0 : owner.business_address) ? owner.business_address : !showFallback ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                style: {
                                                    display: "inline-block",
                                                    width: 180,
                                                    height: 14,
                                                    background: "#eee",
                                                    borderRadius: 6
                                                },
                                                className: "jsx-97634de14f864c20"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Footer/FooterOne.jsx",
                                                lineNumber: 54,
                                                columnNumber: 19
                                            }, ("TURBOPACK compile-time value", void 0)) : addressText
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/Footer/FooterOne.jsx",
                                            lineNumber: 52,
                                            columnNumber: 15
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/Footer/FooterOne.jsx",
                                    lineNumber: 48,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "jsx-97634de14f864c20" + " " + 'flex-align gap-16 mb-16',
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "jsx-97634de14f864c20" + " " + 'w-32 h-32 flex-center rounded-circle bg-main-600 text-white text-md flex-shrink-0',
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                className: "jsx-97634de14f864c20" + " " + 'ph-fill ph-phone-call'
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Footer/FooterOne.jsx",
                                                lineNumber: 63,
                                                columnNumber: 17
                                            }, ("TURBOPACK compile-time value", void 0))
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/Footer/FooterOne.jsx",
                                            lineNumber: 62,
                                            columnNumber: 15
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "jsx-97634de14f864c20" + " " + 'flex-align gap-16 flex-wrap',
                                            children: (owner === null || owner === void 0 ? void 0 : owner.phone) ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                href: "tel:".concat(owner.phone),
                                                className: "jsx-97634de14f864c20" + " " + 'text-md text-gray-900 hover-text-main-600',
                                                children: owner.phone
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Footer/FooterOne.jsx",
                                                lineNumber: 67,
                                                columnNumber: 19
                                            }, ("TURBOPACK compile-time value", void 0)) : !showFallback ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: {
                                                    width: 120,
                                                    height: 14,
                                                    background: "#eee",
                                                    borderRadius: 6
                                                },
                                                className: "jsx-97634de14f864c20"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Footer/FooterOne.jsx",
                                                lineNumber: 69,
                                                columnNumber: 19
                                            }, ("TURBOPACK compile-time value", void 0)) : __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Footer$2f$data$2f$footerConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["footerConfig"].companyInfo.phones.map((p, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].Fragment, {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                            href: p.href,
                                                            className: "jsx-97634de14f864c20" + " " + 'text-md text-gray-900 hover-text-main-600',
                                                            children: p.number
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/Footer/FooterOne.jsx",
                                                            lineNumber: 73,
                                                            columnNumber: 23
                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                        i < __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Footer$2f$data$2f$footerConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["footerConfig"].companyInfo.phones.length - 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "jsx-97634de14f864c20" + " " + 'text-md text-main-600 ',
                                                            children: "or"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/Footer/FooterOne.jsx",
                                                            lineNumber: 74,
                                                            columnNumber: 74
                                                        }, ("TURBOPACK compile-time value", void 0))
                                                    ]
                                                }, i, true, {
                                                    fileName: "[project]/src/components/Footer/FooterOne.jsx",
                                                    lineNumber: 72,
                                                    columnNumber: 21
                                                }, ("TURBOPACK compile-time value", void 0)))
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/Footer/FooterOne.jsx",
                                            lineNumber: 65,
                                            columnNumber: 15
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/Footer/FooterOne.jsx",
                                    lineNumber: 61,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "jsx-97634de14f864c20" + " " + 'flex-align gap-16 mb-16',
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "jsx-97634de14f864c20" + " " + 'w-32 h-32 flex-center rounded-circle bg-main-600 text-white text-md flex-shrink-0',
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                className: "jsx-97634de14f864c20" + " " + 'ph-fill ph-envelope'
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Footer/FooterOne.jsx",
                                                lineNumber: 83,
                                                columnNumber: 17
                                            }, ("TURBOPACK compile-time value", void 0))
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/Footer/FooterOne.jsx",
                                            lineNumber: 82,
                                            columnNumber: 15
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        (owner === null || owner === void 0 ? void 0 : owner.support_email) ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            href: "mailto:".concat(owner.support_email),
                                            className: "text-md text-gray-900 hover-text-main-600",
                                            children: owner.support_email
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/Footer/FooterOne.jsx",
                                            lineNumber: 86,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0)) : !showFallback ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            style: {
                                                width: 160,
                                                height: 14,
                                                background: "#eee",
                                                borderRadius: 6
                                            },
                                            className: "jsx-97634de14f864c20"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/Footer/FooterOne.jsx",
                                            lineNumber: 88,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Footer$2f$data$2f$footerConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["footerConfig"].companyInfo.email.href,
                                            className: "text-md text-gray-900 hover-text-main-600",
                                            children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Footer$2f$data$2f$footerConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["footerConfig"].companyInfo.email.address
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/Footer/FooterOne.jsx",
                                            lineNumber: 90,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/Footer/FooterOne.jsx",
                                    lineNumber: 81,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "jsx-97634de14f864c20" + " " + 'flex-align gap-16 mb-16',
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "jsx-97634de14f864c20" + " " + 'w-32 h-32 flex-center rounded-circle bg-main-600 text-white text-md flex-shrink-0',
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                className: "jsx-97634de14f864c20" + " " + 'ph-fill ph-whatsapp-logo'
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Footer/FooterOne.jsx",
                                                lineNumber: 96,
                                                columnNumber: 17
                                            }, ("TURBOPACK compile-time value", void 0))
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/Footer/FooterOne.jsx",
                                            lineNumber: 95,
                                            columnNumber: 15
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                            href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Footer$2f$data$2f$footerConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["footerConfig"].companyInfo.whatsapp.href,
                                            target: "_blank",
                                            rel: "noopener noreferrer",
                                            className: "jsx-97634de14f864c20" + " " + 'text-md text-gray-900 hover-text-main-600',
                                            children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Footer$2f$data$2f$footerConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["footerConfig"].companyInfo.whatsapp.number
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/Footer/FooterOne.jsx",
                                            lineNumber: 98,
                                            columnNumber: 15
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/Footer/FooterOne.jsx",
                                    lineNumber: 94,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/Footer/FooterOne.jsx",
                            lineNumber: 33,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "jsx-97634de14f864c20" + " " + 'footer-item',
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h6", {
                                    className: "jsx-97634de14f864c20" + " " + 'footer-item__title',
                                    children: t("footer.information")
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Footer/FooterOne.jsx",
                                    lineNumber: 106,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                    className: "jsx-97634de14f864c20" + " " + 'footer-menu',
                                    children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Footer$2f$data$2f$footerConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["footerConfig"].informationLinks.map((link, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                            className: "jsx-97634de14f864c20" + " " + 'mb-16',
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                href: link.href,
                                                className: "text-gray-600 hover-text-main-600",
                                                children: link.textKey ? t(link.textKey) : link.text
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Footer/FooterOne.jsx",
                                                lineNumber: 110,
                                                columnNumber: 19
                                            }, ("TURBOPACK compile-time value", void 0))
                                        }, index, false, {
                                            fileName: "[project]/src/components/Footer/FooterOne.jsx",
                                            lineNumber: 109,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0)))
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Footer/FooterOne.jsx",
                                    lineNumber: 107,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/Footer/FooterOne.jsx",
                            lineNumber: 105,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "jsx-97634de14f864c20" + " " + 'footer-item',
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h6", {
                                    className: "jsx-97634de14f864c20" + " " + 'footer-item__title',
                                    children: t("footer.customerSupport")
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Footer/FooterOne.jsx",
                                    lineNumber: 123,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                    className: "jsx-97634de14f864c20" + " " + 'footer-menu',
                                    children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Footer$2f$data$2f$footerConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["footerConfig"].customerSupport.map((link, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                            className: "jsx-97634de14f864c20" + " " + 'mb-16',
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                href: link.href,
                                                className: "text-gray-600 hover-text-main-600",
                                                children: link.textKey ? t(link.textKey) : link.text
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Footer/FooterOne.jsx",
                                                lineNumber: 127,
                                                columnNumber: 19
                                            }, ("TURBOPACK compile-time value", void 0))
                                        }, index, false, {
                                            fileName: "[project]/src/components/Footer/FooterOne.jsx",
                                            lineNumber: 126,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0)))
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Footer/FooterOne.jsx",
                                    lineNumber: 124,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/Footer/FooterOne.jsx",
                            lineNumber: 122,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "jsx-97634de14f864c20" + " " + 'footer-item',
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h6", {
                                    className: "jsx-97634de14f864c20" + " " + 'footer-item__title',
                                    children: t("footer.myAccount")
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Footer/FooterOne.jsx",
                                    lineNumber: 140,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                    className: "jsx-97634de14f864c20" + " " + 'footer-menu',
                                    children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Footer$2f$data$2f$footerConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["footerConfig"].myAccount.map((link, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                            className: "jsx-97634de14f864c20" + " " + 'mb-16',
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                href: link.href,
                                                className: "text-gray-600 hover-text-main-600",
                                                children: link.textKey ? t(link.textKey) : link.text
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Footer/FooterOne.jsx",
                                                lineNumber: 144,
                                                columnNumber: 19
                                            }, ("TURBOPACK compile-time value", void 0))
                                        }, index, false, {
                                            fileName: "[project]/src/components/Footer/FooterOne.jsx",
                                            lineNumber: 143,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0)))
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Footer/FooterOne.jsx",
                                    lineNumber: 141,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/Footer/FooterOne.jsx",
                            lineNumber: 139,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "jsx-97634de14f864c20" + " " + 'footer-item',
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h6", {
                                    className: "jsx-97634de14f864c20" + " " + 'footer-item__title',
                                    children: t("footer.allPolicies")
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Footer/FooterOne.jsx",
                                    lineNumber: 157,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                    className: "jsx-97634de14f864c20" + " " + 'footer-menu',
                                    children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Footer$2f$data$2f$footerConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["footerConfig"].policies.map((link, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                            className: "jsx-97634de14f864c20" + " " + 'mb-16',
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                href: link.href,
                                                className: "text-gray-600 hover-text-main-600",
                                                children: link.textKey ? t(link.textKey) : link.text
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Footer/FooterOne.jsx",
                                                lineNumber: 161,
                                                columnNumber: 19
                                            }, ("TURBOPACK compile-time value", void 0))
                                        }, index, false, {
                                            fileName: "[project]/src/components/Footer/FooterOne.jsx",
                                            lineNumber: 160,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0)))
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Footer/FooterOne.jsx",
                                    lineNumber: 158,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/Footer/FooterOne.jsx",
                            lineNumber: 156,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "jsx-97634de14f864c20" + " " + 'footer-item',
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h6", {
                                    className: "jsx-97634de14f864c20" + " " + '',
                                    children: t("footer.shopOnTheGo")
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Footer/FooterOne.jsx",
                                    lineNumber: 174,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "jsx-97634de14f864c20" + " " + 'mb-16',
                                    children: t("footer.appDescription")
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Footer/FooterOne.jsx",
                                    lineNumber: 175,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "jsx-97634de14f864c20" + " " + 'flex-align gap-8 my-32',
                                    children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Footer$2f$data$2f$footerConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["footerConfig"].mobileApps.appStores.map((app, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            href: app.href,
                                            className: "",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                src: app.image,
                                                alt: app.name,
                                                className: "jsx-97634de14f864c20"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Footer/FooterOne.jsx",
                                                lineNumber: 179,
                                                columnNumber: 19
                                            }, ("TURBOPACK compile-time value", void 0))
                                        }, index, false, {
                                            fileName: "[project]/src/components/Footer/FooterOne.jsx",
                                            lineNumber: 178,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0)))
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Footer/FooterOne.jsx",
                                    lineNumber: 176,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                    className: "jsx-97634de14f864c20" + " " + 'flex-align gap-16',
                                    children: socialLinks.map((social, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                            className: "jsx-97634de14f864c20",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                href: social.href,
                                                className: "w-44 h-44 flex-center bg-main-100 text-main-600 text-xl rounded-circle hover-bg-main-600 hover-text-white",
                                                target: "_blank",
                                                rel: "noopener noreferrer",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                    className: "jsx-97634de14f864c20" + " " + (social.icon || "")
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/Footer/FooterOne.jsx",
                                                    lineNumber: 192,
                                                    columnNumber: 21
                                                }, ("TURBOPACK compile-time value", void 0))
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Footer/FooterOne.jsx",
                                                lineNumber: 186,
                                                columnNumber: 19
                                            }, ("TURBOPACK compile-time value", void 0))
                                        }, index, false, {
                                            fileName: "[project]/src/components/Footer/FooterOne.jsx",
                                            lineNumber: 185,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0)))
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Footer/FooterOne.jsx",
                                    lineNumber: 183,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/Footer/FooterOne.jsx",
                            lineNumber: 173,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/Footer/FooterOne.jsx",
                    lineNumber: 32,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/src/components/Footer/FooterOne.jsx",
                lineNumber: 31,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    borderTop: "1px solid rgba(255,255,255,0.08)",
                    marginTop: "48px",
                    paddingTop: "20px",
                    paddingBottom: "4px"
                },
                className: "jsx-97634de14f864c20",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "jsx-97634de14f864c20" + " " + "container container-lg",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "jsx-97634de14f864c20" + " " + "d-flex flex-wrap align-items-center justify-content-between gap-12",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                style: {
                                    fontSize: "13px"
                                },
                                className: "jsx-97634de14f864c20" + " " + "text-gray-500 mb-0",
                                children: [
                                    "© ",
                                    new Date().getFullYear(),
                                    " ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "jsx-97634de14f864c20" + " " + "fw-semibold text-gray-700",
                                        children: "SobarbazarBD"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Footer/FooterOne.jsx",
                                        lineNumber: 215,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    ". All rights reserved."
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Footer/FooterOne.jsx",
                                lineNumber: 213,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                style: {
                                    fontSize: "13px"
                                },
                                className: "jsx-97634de14f864c20" + " " + "text-gray-500 mb-0",
                                children: [
                                    "Designed & Developed by",
                                    " ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "jsx-97634de14f864c20" + " " + "fw-semibold text-main-600",
                                        children: "SobarbazarBD Team"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Footer/FooterOne.jsx",
                                        lineNumber: 219,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Footer/FooterOne.jsx",
                                lineNumber: 217,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/Footer/FooterOne.jsx",
                        lineNumber: 212,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0))
                }, void 0, false, {
                    fileName: "[project]/src/components/Footer/FooterOne.jsx",
                    lineNumber: 211,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/src/components/Footer/FooterOne.jsx",
                lineNumber: 203,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                id: "97634de14f864c20",
                children: ".footer-responsive-grid.jsx-97634de14f864c20{grid-template-columns:1.5fr repeat(4,1fr) 1.2fr;gap:32px;display:grid}@media (max-width:1199px){.footer-responsive-grid.jsx-97634de14f864c20{grid-template-columns:repeat(3,1fr)}.footer-item--company.jsx-97634de14f864c20{grid-column:1/-1}}@media (max-width:767px){.footer-responsive-grid.jsx-97634de14f864c20{grid-template-columns:repeat(2,1fr);gap:24px}.footer-item--company.jsx-97634de14f864c20{grid-column:1/-1}}@media (max-width:479px){.footer-responsive-grid.jsx-97634de14f864c20{grid-template-columns:repeat(2,minmax(0,1fr));gap:20px}.footer-item--company.jsx-97634de14f864c20,.footer-item.jsx-97634de14f864c20:last-child{grid-column:1/-1}}"
            }, void 0, false, void 0, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/Footer/FooterOne.jsx",
        lineNumber: 30,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_s(FooterOne, "a7gCJbe8zq3YDj+PjuNUcwKwOsU=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$useTranslation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslation"]
    ];
});
_c = FooterOne;
const __TURBOPACK__default__export__ = FooterOne;
var _c;
__turbopack_context__.k.register(_c, "FooterOne");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/TawkToWidget.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
"use client";
;
const TAWK_PROPERTY_ID = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].env.NEXT_PUBLIC_TAWK_PROPERTY_ID;
const TAWK_WIDGET_ID = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].env.NEXT_PUBLIC_TAWK_WIDGET_ID;
const TawkToWidget = ()=>{
    _s();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "TawkToWidget.useEffect": ()=>{
            const isConfigured = Boolean(TAWK_PROPERTY_ID) && Boolean(TAWK_WIDGET_ID) && !String(TAWK_PROPERTY_ID).includes('YOUR_') && !String(TAWK_WIDGET_ID).includes('YOUR_');
            // Skip loading third-party widget when credentials are not configured.
            if (!isConfigured) return;
            const timer = window.setTimeout({
                "TawkToWidget.useEffect.timer": ()=>{
                    if (document.getElementById('tawk-script')) return;
                    const script = document.createElement('script');
                    script.id = 'tawk-script';
                    script.async = true;
                    script.src = "https://embed.tawk.to/".concat(TAWK_PROPERTY_ID, "/").concat(TAWK_WIDGET_ID);
                    script.charset = 'UTF-8';
                    script.setAttribute('crossorigin', '*');
                    const firstScript = document.getElementsByTagName('script')[0];
                    if (firstScript && firstScript.parentNode) {
                        firstScript.parentNode.insertBefore(script, firstScript);
                    }
                }
            }["TawkToWidget.useEffect.timer"], 4000);
            // Cleanup
            return ({
                "TawkToWidget.useEffect": ()=>{
                    window.clearTimeout(timer);
                    const tawkScript = document.getElementById('tawk-script');
                    if (tawkScript) {
                        tawkScript.remove();
                    }
                    const tawkWidget = document.getElementById('tawkId');
                    if (tawkWidget) {
                        tawkWidget.remove();
                    }
                }
            })["TawkToWidget.useEffect"];
        }
    }["TawkToWidget.useEffect"], []);
    return null;
};
_s(TawkToWidget, "OD7bBpZva5O2jO+Puf00hKivP7c=");
_c = TawkToWidget;
const __TURBOPACK__default__export__ = TawkToWidget;
var _c;
__turbopack_context__.k.register(_c, "TawkToWidget");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/FloatingCart.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2d$dom$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react-dom/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$CartContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/CartContext.jsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
const FloatingCart = ()=>{
    _s();
    const { cartCount, openSidebar } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$CartContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCart"])();
    const [isBouncing, setIsBouncing] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [flyingItems, setFlyingItems] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [prevCount, setPrevCount] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(cartCount);
    const bagRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const idCounter = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    // Badge pop animation when count changes
    const countChanged = cartCount !== prevCount;
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "FloatingCart.useEffect": ()=>{
            setPrevCount(cartCount);
        }
    }["FloatingCart.useEffect"], [
        cartCount
    ]);
    // Listen for flyToCart events
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "FloatingCart.useEffect": ()=>{
            const handler = {
                "FloatingCart.useEffect.handler": (e)=>{
                    const { imageUrl, startX, startY } = e.detail;
                    const id = ++idCounter.current;
                    // Get bag position at dispatch time
                    let endX = window.innerWidth - 40;
                    let endY = window.innerHeight / 2;
                    if (bagRef.current) {
                        const rect = bagRef.current.getBoundingClientRect();
                        endX = rect.left + rect.width / 2;
                        endY = rect.top + rect.height / 2;
                    }
                    setFlyingItems({
                        "FloatingCart.useEffect.handler": (prev)=>[
                                ...prev,
                                {
                                    id,
                                    imageUrl,
                                    startX,
                                    startY,
                                    endX,
                                    endY
                                }
                            ]
                    }["FloatingCart.useEffect.handler"]);
                    // Remove flying item after animation and trigger bounce
                    setTimeout({
                        "FloatingCart.useEffect.handler": ()=>{
                            setFlyingItems({
                                "FloatingCart.useEffect.handler": (prev)=>prev.filter({
                                        "FloatingCart.useEffect.handler": (item)=>item.id !== id
                                    }["FloatingCart.useEffect.handler"])
                            }["FloatingCart.useEffect.handler"]);
                            setIsBouncing(true);
                            setTimeout({
                                "FloatingCart.useEffect.handler": ()=>setIsBouncing(false)
                            }["FloatingCart.useEffect.handler"], 500);
                        }
                    }["FloatingCart.useEffect.handler"], 700);
                }
            }["FloatingCart.useEffect.handler"];
            window.addEventListener("flyToCart", handler);
            return ({
                "FloatingCart.useEffect": ()=>window.removeEventListener("flyToCart", handler)
            })["FloatingCart.useEffect"];
        }
    }["FloatingCart.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "floating-cart",
                ref: bagRef,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    className: "floating-cart__btn".concat(isBouncing ? " floating-cart__btn--bounce" : ""),
                    onClick: openSidebar,
                    "aria-label": "Open shopping cart",
                    type: "button",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                            className: "ph ph-bag"
                        }, void 0, false, {
                            fileName: "[project]/src/components/FloatingCart.jsx",
                            lineNumber: 62,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0)),
                        cartCount > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "floating-cart__badge".concat(countChanged ? " floating-cart__badge--pop" : ""),
                            children: cartCount
                        }, cartCount, false, {
                            fileName: "[project]/src/components/FloatingCart.jsx",
                            lineNumber: 64,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/FloatingCart.jsx",
                    lineNumber: 56,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/src/components/FloatingCart.jsx",
                lineNumber: 55,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            typeof document !== "undefined" && flyingItems.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2d$dom$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createPortal"])(/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "fly-to-cart-item",
                    style: {
                        "--start-x": "".concat(item.startX, "px"),
                        "--start-y": "".concat(item.startY, "px"),
                        "--end-x": "".concat(item.endX, "px"),
                        "--end-y": "".concat(item.endY, "px")
                    },
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                        src: item.imageUrl,
                        alt: "",
                        onError: (e)=>{
                            e.target.onerror = null;
                            e.target.src = "/assets/images/thumbs/product-two-img1.png";
                        }
                    }, void 0, false, {
                        fileName: "[project]/src/components/FloatingCart.jsx",
                        lineNumber: 88,
                        columnNumber: 15
                    }, ("TURBOPACK compile-time value", void 0))
                }, item.id, false, {
                    fileName: "[project]/src/components/FloatingCart.jsx",
                    lineNumber: 78,
                    columnNumber: 13
                }, ("TURBOPACK compile-time value", void 0)), document.body))
        ]
    }, void 0, true);
};
_s(FloatingCart, "2PpcZ/xd6u6gT/EK78LhpaEF7kE=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$CartContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCart"]
    ];
});
_c = FloatingCart;
const __TURBOPACK__default__export__ = FloatingCart;
var _c;
__turbopack_context__.k.register(_c, "FloatingCart");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/CategorySidebar.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$NavFooterProvider$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/NavFooterProvider.jsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
// Map category name to Phosphor filled icon
const getIconForCategory = function() {
    let name = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "";
    const n = name.toLowerCase();
    if (n.includes("book") || n.includes("stationery") || n.includes("education")) return "ph-fill ph-book-open-text";
    if (n.includes("electronic") || n.includes("laptop") || n.includes("computer")) return "ph-fill ph-desktop-tower";
    if (n.includes("mobile") || n.includes("phone") || n.includes("tablet")) return "ph-fill ph-device-mobile";
    if (n.includes("fashion") || n.includes("clothing") || n.includes("shirt") || n.includes("dress") || n.includes("apparel")) return "ph-fill ph-t-shirt";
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
    {
        bg: "#fef3c7",
        color: "#d97706"
    },
    {
        bg: "#dbeafe",
        color: "#2563eb"
    },
    {
        bg: "#fce7f3",
        color: "#db2777"
    },
    {
        bg: "#d1fae5",
        color: "#059669"
    },
    {
        bg: "#ede9fe",
        color: "#7c3aed"
    },
    {
        bg: "#ffedd5",
        color: "#ea580c"
    },
    {
        bg: "#e0f2fe",
        color: "#0284c7"
    },
    {
        bg: "#fef9c3",
        color: "#ca8a04"
    },
    {
        bg: "#f3e8ff",
        color: "#9333ea"
    },
    {
        bg: "#dcfce7",
        color: "#16a34a"
    },
    {
        bg: "#fee2e2",
        color: "#dc2626"
    },
    {
        bg: "#cffafe",
        color: "#0891b2"
    }
];
const CategorySidebar = ()=>{
    _s();
    const navFooter = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$NavFooterProvider$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["NavFooterContext"]);
    var _navFooter_categories;
    const categories = (_navFooter_categories = navFooter === null || navFooter === void 0 ? void 0 : navFooter.categories) !== null && _navFooter_categories !== void 0 ? _navFooter_categories : [];
    var _navFooter_exclusiveCategories;
    const exclusiveCategories = (_navFooter_exclusiveCategories = navFooter === null || navFooter === void 0 ? void 0 : navFooter.exclusiveCategories) !== null && _navFooter_exclusiveCategories !== void 0 ? _navFooter_exclusiveCategories : [];
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"])();
    const [expandedCategories, setExpandedCategories] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({});
    const toggleCategory = (catId)=>{
        setExpandedCategories((prev)=>({
                ...prev,
                [catId]: !prev[catId]
            }));
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
        className: "global-sidebar",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "global-sidebar__inner",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    href: "/rokomari#all-products",
                    className: "global-sidebar__header",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "global-sidebar__header-icon",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                className: "ph-fill ph-squares-four"
                            }, void 0, false, {
                                fileName: "[project]/src/components/CategorySidebar.jsx",
                                lineNumber: 73,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0))
                        }, void 0, false, {
                            fileName: "[project]/src/components/CategorySidebar.jsx",
                            lineNumber: 72,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            children: "All Categories"
                        }, void 0, false, {
                            fileName: "[project]/src/components/CategorySidebar.jsx",
                            lineNumber: 75,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/CategorySidebar.jsx",
                    lineNumber: 71,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                    className: "global-sidebar__nav",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                        className: "global-sidebar__list",
                        children: [
                            exclusiveCategories.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                className: "global-sidebar__item global-sidebar__item--rakamari",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "global-sidebar__link global-sidebar__link--parent",
                                        onClick: ()=>toggleCategory('exclusive'),
                                        style: {
                                            cursor: 'pointer'
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "global-sidebar__icon-box",
                                                style: {
                                                    background: '#fee2e2',
                                                    color: '#dc2626'
                                                },
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                    className: "ph-fill ph-fire"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/CategorySidebar.jsx",
                                                    lineNumber: 91,
                                                    columnNumber: 21
                                                }, ("TURBOPACK compile-time value", void 0))
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/CategorySidebar.jsx",
                                                lineNumber: 87,
                                                columnNumber: 19
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "global-sidebar__name",
                                                children: "Rakamari"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/CategorySidebar.jsx",
                                                lineNumber: 93,
                                                columnNumber: 19
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "global-sidebar__arrow ".concat(expandedCategories['exclusive'] ? 'expanded' : ''),
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                    className: "ph ph-caret-down"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/CategorySidebar.jsx",
                                                    lineNumber: 95,
                                                    columnNumber: 21
                                                }, ("TURBOPACK compile-time value", void 0))
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/CategorySidebar.jsx",
                                                lineNumber: 94,
                                                columnNumber: 19
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/CategorySidebar.jsx",
                                        lineNumber: 82,
                                        columnNumber: 17
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    expandedCategories['exclusive'] && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                        className: "global-sidebar__submenu",
                                        children: exclusiveCategories.map((exCat)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                className: "global-sidebar__submenu-item",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                    href: "/rokomari?category=".concat(exCat.droploo_id, "#all-products"),
                                                    className: "global-sidebar__submenu-link",
                                                    children: exCat.name
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/CategorySidebar.jsx",
                                                    lineNumber: 102,
                                                    columnNumber: 25
                                                }, ("TURBOPACK compile-time value", void 0))
                                            }, exCat.id, false, {
                                                fileName: "[project]/src/components/CategorySidebar.jsx",
                                                lineNumber: 101,
                                                columnNumber: 23
                                            }, ("TURBOPACK compile-time value", void 0)))
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/CategorySidebar.jsx",
                                        lineNumber: 99,
                                        columnNumber: 19
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/CategorySidebar.jsx",
                                lineNumber: 81,
                                columnNumber: 15
                            }, ("TURBOPACK compile-time value", void 0)),
                            categories.length > 0 ? categories.map((cat, idx)=>{
                                const isExpanded = expandedCategories[cat.id];
                                const hasSubcategories = cat.subcategories && cat.subcategories.length > 0;
                                const iconClass = getIconForCategory(cat.name);
                                const colorSet = iconColors[idx % iconColors.length];
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                    className: "global-sidebar__item",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "global-sidebar__link global-sidebar__link--parent",
                                            onClick: ()=>hasSubcategories && toggleCategory(cat.id),
                                            style: {
                                                cursor: hasSubcategories ? 'pointer' : 'default'
                                            },
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                    href: "/category/".concat(cat.id),
                                                    className: "global-sidebar__link-inner",
                                                    onClick: (e)=>e.stopPropagation(),
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "global-sidebar__icon-box",
                                                            style: {
                                                                background: colorSet.bg,
                                                                color: colorSet.color
                                                            },
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                                className: iconClass
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/CategorySidebar.jsx",
                                                                lineNumber: 139,
                                                                columnNumber: 29
                                                            }, ("TURBOPACK compile-time value", void 0))
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/CategorySidebar.jsx",
                                                            lineNumber: 135,
                                                            columnNumber: 27
                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "global-sidebar__name",
                                                            children: cat.name
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/CategorySidebar.jsx",
                                                            lineNumber: 141,
                                                            columnNumber: 27
                                                        }, ("TURBOPACK compile-time value", void 0))
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/CategorySidebar.jsx",
                                                    lineNumber: 130,
                                                    columnNumber: 25
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                hasSubcategories && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "global-sidebar__arrow ".concat(isExpanded ? 'expanded' : ''),
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                        className: "ph ph-caret-down"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/CategorySidebar.jsx",
                                                        lineNumber: 145,
                                                        columnNumber: 29
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/CategorySidebar.jsx",
                                                    lineNumber: 144,
                                                    columnNumber: 27
                                                }, ("TURBOPACK compile-time value", void 0))
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/CategorySidebar.jsx",
                                            lineNumber: 125,
                                            columnNumber: 23
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        hasSubcategories && isExpanded && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                            className: "global-sidebar__submenu",
                                            children: cat.subcategories.map((subCat)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                    className: "global-sidebar__submenu-item",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                        href: "/category/".concat(cat.id, "?subcategory=").concat(subCat.id),
                                                        className: "global-sidebar__submenu-link",
                                                        children: subCat.name
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/CategorySidebar.jsx",
                                                        lineNumber: 153,
                                                        columnNumber: 31
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                }, subCat.id, false, {
                                                    fileName: "[project]/src/components/CategorySidebar.jsx",
                                                    lineNumber: 152,
                                                    columnNumber: 29
                                                }, ("TURBOPACK compile-time value", void 0)))
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/CategorySidebar.jsx",
                                            lineNumber: 150,
                                            columnNumber: 25
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, cat.id, true, {
                                    fileName: "[project]/src/components/CategorySidebar.jsx",
                                    lineNumber: 124,
                                    columnNumber: 21
                                }, ("TURBOPACK compile-time value", void 0));
                            }) : Array.from({
                                length: 10
                            }).map((_, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                    className: "global-sidebar__item",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "global-sidebar__skeleton",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "global-sidebar__skeleton-icon"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/CategorySidebar.jsx",
                                                lineNumber: 169,
                                                columnNumber: 23
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "global-sidebar__skeleton-text"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/CategorySidebar.jsx",
                                                lineNumber: 170,
                                                columnNumber: 23
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/CategorySidebar.jsx",
                                        lineNumber: 168,
                                        columnNumber: 21
                                    }, ("TURBOPACK compile-time value", void 0))
                                }, i, false, {
                                    fileName: "[project]/src/components/CategorySidebar.jsx",
                                    lineNumber: 167,
                                    columnNumber: 19
                                }, ("TURBOPACK compile-time value", void 0)))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/CategorySidebar.jsx",
                        lineNumber: 78,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0))
                }, void 0, false, {
                    fileName: "[project]/src/components/CategorySidebar.jsx",
                    lineNumber: 77,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "global-sidebar__footer",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        href: "/shop",
                        className: "global-sidebar__browse-all",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                className: "ph-fill ph-storefront"
                            }, void 0, false, {
                                fileName: "[project]/src/components/CategorySidebar.jsx",
                                lineNumber: 178,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: "Browse All Products"
                            }, void 0, false, {
                                fileName: "[project]/src/components/CategorySidebar.jsx",
                                lineNumber: 179,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/CategorySidebar.jsx",
                        lineNumber: 177,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0))
                }, void 0, false, {
                    fileName: "[project]/src/components/CategorySidebar.jsx",
                    lineNumber: 176,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0))
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/CategorySidebar.jsx",
            lineNumber: 70,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/src/components/CategorySidebar.jsx",
        lineNumber: 69,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_s(CategorySidebar, "Lrpf+slQLn73fUUs1EDOw42rWtU=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"]
    ];
});
_c = CategorySidebar;
const __TURBOPACK__default__export__ = CategorySidebar;
var _c;
__turbopack_context__.k.register(_c, "CategorySidebar");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/WhatsappFloat.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/styled-jsx/style.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
const WhatsappFloat = ()=>{
    _s();
    const [isVisible, setIsVisible] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [showTooltip, setShowTooltip] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [showAppPromo, setShowAppPromo] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const phoneNumber = "8801348080750";
    const message = "Hello! I have a question about your products.";
    const appDownloadUrl = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].env.NEXT_PUBLIC_MOBILE_APP_URL || "#";
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "WhatsappFloat.useEffect": ()=>{
            const timer = setTimeout({
                "WhatsappFloat.useEffect.timer": ()=>setIsVisible(true)
            }["WhatsappFloat.useEffect.timer"], 1000);
            return ({
                "WhatsappFloat.useEffect": ()=>clearTimeout(timer)
            })["WhatsappFloat.useEffect"];
        }
    }["WhatsappFloat.useEffect"], []);
    const handleWhatsAppClick = ()=>{
        const whatsappUrl = "https://wa.me/".concat(phoneNumber, "?text=").concat(encodeURIComponent(message));
        window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            showAppPromo && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
                "aria-label": "মোবাইল অ্যাপের বিশেষ ছাড়",
                className: "jsx-8d40cfbb9da013dc" + " " + "app-promo-panel",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: ()=>setShowAppPromo(false),
                        "aria-label": "অ্যাপ অফার বন্ধ করুন",
                        className: "jsx-8d40cfbb9da013dc" + " " + "app-promo-panel__close",
                        children: "×"
                    }, void 0, false, {
                        fileName: "[project]/src/components/WhatsappFloat.jsx",
                        lineNumber: 26,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "jsx-8d40cfbb9da013dc" + " " + "app-promo-panel__eyebrow",
                        children: "অ্যাপ ব্যবহারকারীদের জন্য"
                    }, void 0, false, {
                        fileName: "[project]/src/components/WhatsappFloat.jsx",
                        lineNumber: 34,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                        className: "jsx-8d40cfbb9da013dc" + " " + "app-promo-panel__title",
                        children: "অ্যাপেই ৫% ছাড়"
                    }, void 0, false, {
                        fileName: "[project]/src/components/WhatsappFloat.jsx",
                        lineNumber: 35,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "jsx-8d40cfbb9da013dc" + " " + "app-promo-panel__copy",
                        children: "মোবাইল অ্যাপটি ডাউনলোড করুন। সকল পণ্যে ৫% ছাড় পান।"
                    }, void 0, false, {
                        fileName: "[project]/src/components/WhatsappFloat.jsx",
                        lineNumber: 36,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                        href: appDownloadUrl,
                        target: appDownloadUrl === "#" ? undefined : "_blank",
                        rel: appDownloadUrl === "#" ? undefined : "noopener noreferrer",
                        onClick: (event)=>appDownloadUrl === "#" && event.preventDefault(),
                        "aria-disabled": appDownloadUrl === "#",
                        className: "jsx-8d40cfbb9da013dc" + " " + "app-promo-panel__download ".concat(appDownloadUrl === "#" ? "app-promo-panel__download--pending" : ""),
                        children: [
                            "অ্যাপ ডাউনলোড করুন",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                "aria-hidden": "true",
                                className: "jsx-8d40cfbb9da013dc",
                                children: "→"
                            }, void 0, false, {
                                fileName: "[project]/src/components/WhatsappFloat.jsx",
                                lineNumber: 48,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/WhatsappFloat.jsx",
                        lineNumber: 39,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/WhatsappFloat.jsx",
                lineNumber: 25,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                onClick: ()=>setShowAppPromo((current)=>!current),
                "aria-label": "মোবাইল অ্যাপ ডাউনলোড করে সকল পণ্যে ৫% ছাড় পান",
                "aria-expanded": showAppPromo,
                title: "মোবাইল অ্যাপ ডাউনলোড করে সকল পণ্যে ৫% ছাড় পান",
                className: "jsx-8d40cfbb9da013dc" + " " + "app-discount-float ".concat(isVisible ? "app-discount-float--visible" : ""),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "jsx-8d40cfbb9da013dc" + " " + "app-discount-float__value",
                        children: "5%"
                    }, void 0, false, {
                        fileName: "[project]/src/components/WhatsappFloat.jsx",
                        lineNumber: 61,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "jsx-8d40cfbb9da013dc" + " " + "app-discount-float__label",
                        children: "OFF"
                    }, void 0, false, {
                        fileName: "[project]/src/components/WhatsappFloat.jsx",
                        lineNumber: 62,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/WhatsappFloat.jsx",
                lineNumber: 53,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                onMouseEnter: ()=>setShowTooltip(true),
                onMouseLeave: ()=>setShowTooltip(false),
                onClick: handleWhatsAppClick,
                onKeyDown: (event)=>{
                    if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        handleWhatsAppClick();
                    }
                },
                role: "button",
                tabIndex: 0,
                "aria-label": "Chat on WhatsApp",
                className: "jsx-8d40cfbb9da013dc" + " " + "whatsapp-float ".concat(isVisible ? "whatsapp-float--visible" : ""),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "jsx-8d40cfbb9da013dc" + " " + "whatsapp-float__icon",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                            viewBox: "0 0 32 32",
                            xmlns: "http://www.w3.org/2000/svg",
                            fill: "currentColor",
                            width: "28",
                            height: "28",
                            className: "jsx-8d40cfbb9da013dc",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                d: "M16.002 0h-.004C7.165 0 0 7.165 0 16c0 3.498 1.126 6.73 3.036 9.362L1.05 30.95l5.766-1.932C9.271 30.87 12.523 32 16.002 32 24.836 32 32 24.837 32 16S24.836 0 16.002 0zm9.38 22.775c-.393 1.104-1.943 2.025-3.18 2.292-.84.178-1.937.32-5.628-1.21-4.714-1.952-7.762-6.733-7.996-7.047-.226-.314-1.895-2.52-1.895-4.805s1.2-3.41 1.625-3.877c.354-.388.772-.485 1.03-.485.257 0 .515.002.74.013.237.012.556-.09.87.663.32.77 1.094 2.67 1.19 2.864.096.193.16.42.032.678-.128.257-.193.418-.385.644-.193.225-.405.503-.578.676-.193.193-.394.402-.17.787.226.385.998 1.646 2.143 2.666 1.473 1.313 2.715 1.722 3.1 1.914.385.193.61.16.835-.096.226-.257.966-1.125 1.223-1.51.257-.386.514-.322.867-.193.354.128 2.24 1.057 2.625 1.25.385.192.642.29.74.45.096.16.096.932-.297 2.036z",
                                className: "jsx-8d40cfbb9da013dc"
                            }, void 0, false, {
                                fileName: "[project]/src/components/WhatsappFloat.jsx",
                                lineNumber: 82,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0))
                        }, void 0, false, {
                            fileName: "[project]/src/components/WhatsappFloat.jsx",
                            lineNumber: 81,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0))
                    }, void 0, false, {
                        fileName: "[project]/src/components/WhatsappFloat.jsx",
                        lineNumber: 80,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    showTooltip && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "jsx-8d40cfbb9da013dc" + " " + "whatsapp-float__tooltip",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "jsx-8d40cfbb9da013dc",
                            children: "Chat with us on WhatsApp"
                        }, void 0, false, {
                            fileName: "[project]/src/components/WhatsappFloat.jsx",
                            lineNumber: 88,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0))
                    }, void 0, false, {
                        fileName: "[project]/src/components/WhatsappFloat.jsx",
                        lineNumber: 87,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "jsx-8d40cfbb9da013dc" + " " + "whatsapp-float__pulse"
                    }, void 0, false, {
                        fileName: "[project]/src/components/WhatsappFloat.jsx",
                        lineNumber: 91,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/WhatsappFloat.jsx",
                lineNumber: 65,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                id: "8d40cfbb9da013dc",
                children: '.app-promo-panel.jsx-8d40cfbb9da013dc{z-index:9998;color:#17251d;background:#fff;border:1px solid rgba(41,158,96,.22);border-radius:14px;width:270px;padding:17px;animation:.2s ease-out app-promo-open;position:fixed;bottom:174px;right:24px;box-shadow:0 14px 34px rgba(17,65,39,.18),0 3px 9px rgba(0,0,0,.08)}.app-promo-panel.jsx-8d40cfbb9da013dc:after{content:"";background:#fff;border-bottom:1px solid rgba(41,158,96,.22);border-right:1px solid rgba(41,158,96,.22);width:15px;height:15px;position:absolute;bottom:-8px;right:20px;transform:rotate(45deg)}.app-promo-panel__close.jsx-8d40cfbb9da013dc{color:#476052;cursor:pointer;background:#eef7f2;border:0;border-radius:50%;width:30px;height:30px;padding:0;font-size:20px;line-height:1;position:absolute;top:7px;right:7px}.app-promo-panel__eyebrow.jsx-8d40cfbb9da013dc{color:#1c8c50;margin:0 34px 5px 0;font-size:11px;font-weight:800;line-height:1.3;display:block}.app-promo-panel__title.jsx-8d40cfbb9da013dc{margin-bottom:5px;font-size:18px;font-weight:850;line-height:1.3;display:block}.app-promo-panel__copy.jsx-8d40cfbb9da013dc{color:#59685f;margin:0 0 12px;font-size:13px;line-height:1.55}.app-promo-panel__download.jsx-8d40cfbb9da013dc{color:#fff;background:#299e60;border-radius:9px;justify-content:space-between;align-items:center;min-height:42px;padding:9px 12px;font-size:13px;font-weight:800;text-decoration:none;transition:background .18s,transform .18s;display:flex}.app-promo-panel__download.jsx-8d40cfbb9da013dc:hover{color:#fff;background:#207f4e;transform:translateY(-1px)}.app-promo-panel__download--pending.jsx-8d40cfbb9da013dc{cursor:default;background:#789486}@keyframes app-promo-open{0%{opacity:0;transform:translateY(8px)scale(.98)}to{opacity:1;transform:translateY(0)scale(1)}}.app-discount-float.jsx-8d40cfbb9da013dc{z-index:9998;color:#fff;cursor:pointer;opacity:0;background:linear-gradient(145deg,#ffb703 0%,#f57c00 100%);border:3px solid #fff;border-radius:50%;flex-direction:column;justify-content:center;align-items:center;width:60px;height:60px;padding:0;text-decoration:none;transition:opacity .25s,transform .25s,box-shadow .2s;display:flex;position:fixed;bottom:100px;right:24px;transform:scale(.8)translateY(16px);box-shadow:0 5px 16px rgba(245,124,0,.34),0 2px 6px rgba(0,0,0,.16)}.app-discount-float--visible.jsx-8d40cfbb9da013dc{opacity:1;transform:scale(1)translateY(0)}.app-discount-float.jsx-8d40cfbb9da013dc:hover{color:#fff;transform:scale(1.08)translateY(-2px);box-shadow:0 8px 20px rgba(245,124,0,.42),0 3px 8px rgba(0,0,0,.18)}.app-discount-float.jsx-8d40cfbb9da013dc:focus-visible{outline-offset:3px;outline:3px solid rgba(41,158,96,.38)}.app-promo-panel__close.jsx-8d40cfbb9da013dc:focus-visible{outline-offset:3px;outline:3px solid rgba(41,158,96,.38)}.app-promo-panel__download.jsx-8d40cfbb9da013dc:focus-visible{outline-offset:3px;outline:3px solid rgba(41,158,96,.38)}.whatsapp-float.jsx-8d40cfbb9da013dc:focus-visible{outline-offset:3px;outline:3px solid rgba(41,158,96,.38)}.app-discount-float__value.jsx-8d40cfbb9da013dc{letter-spacing:-.4px;font-size:18px;font-weight:900;line-height:1}.app-discount-float__label.jsx-8d40cfbb9da013dc{letter-spacing:.9px;margin-top:3px;font-size:10px;font-weight:900;line-height:1}.whatsapp-float.jsx-8d40cfbb9da013dc{z-index:9999;cursor:pointer;opacity:0;background:linear-gradient(135deg,#25d366 0%,#128c7e 100%);border-radius:50%;justify-content:center;align-items:center;width:60px;height:60px;transition:opacity .3s,transform .3s cubic-bezier(.4,0,.2,1),box-shadow .3s;display:flex;position:fixed;bottom:24px;right:24px;transform:scale(.8)translateY(20px);box-shadow:0 4px 12px rgba(37,211,102,.4),0 2px 6px rgba(0,0,0,.15)}.whatsapp-float--visible.jsx-8d40cfbb9da013dc{opacity:1;transform:scale(1)translateY(0)}.whatsapp-float.jsx-8d40cfbb9da013dc:hover{transform:scale(1.1)translateY(-4px);box-shadow:0 8px 20px rgba(37,211,102,.5),0 4px 10px rgba(0,0,0,.2)}.whatsapp-float.jsx-8d40cfbb9da013dc:active{transform:scale(1.05)translateY(-2px)}.whatsapp-float__icon.jsx-8d40cfbb9da013dc{color:#fff;z-index:2;justify-content:center;align-items:center;display:flex;position:relative}.whatsapp-float__pulse.jsx-8d40cfbb9da013dc{opacity:.6;background:#25d366;border-radius:50%;animation:2s cubic-bezier(.4,0,.6,1) infinite whatsapp-pulse;position:absolute;top:0;bottom:0;left:0;right:0}.whatsapp-float__tooltip.jsx-8d40cfbb9da013dc{color:#333;white-space:nowrap;background:#fff;border-radius:8px;padding:10px 16px;font-size:14px;font-weight:500;animation:.2s tooltip-fade-in;position:absolute;top:50%;right:70px;transform:translateY(-50%);box-shadow:0 4px 12px rgba(0,0,0,.15)}.whatsapp-float__tooltip.jsx-8d40cfbb9da013dc:after{content:"";border-top:6px solid transparent;border-bottom:6px solid transparent;border-left:8px solid #fff;position:absolute;top:50%;right:-8px;transform:translateY(-50%)}@keyframes whatsapp-pulse{0%,to{opacity:.6;transform:scale(1)}50%{opacity:0;transform:scale(1.3)}}@keyframes tooltip-fade-in{0%{opacity:0;transform:translateY(-50%)translate(10px)}to{opacity:1;transform:translateY(-50%)translate(0)}}@media (max-width:768px){.app-promo-panel.jsx-8d40cfbb9da013dc{width:min(270px,100vw - 32px);bottom:226px;right:16px}.app-promo-panel.jsx-8d40cfbb9da013dc:after{right:23px}.app-discount-float.jsx-8d40cfbb9da013dc{width:56px;height:56px;bottom:158px;right:20px}.app-discount-float__value.jsx-8d40cfbb9da013dc{font-size:17px}.whatsapp-float.jsx-8d40cfbb9da013dc{width:56px;height:56px;bottom:90px;right:20px}.whatsapp-float__icon.jsx-8d40cfbb9da013dc svg.jsx-8d40cfbb9da013dc{width:26px;height:26px}.whatsapp-float__tooltip.jsx-8d40cfbb9da013dc{display:none}}@media (min-width:1200px){.app-promo-panel.jsx-8d40cfbb9da013dc,.app-discount-float.jsx-8d40cfbb9da013dc,.whatsapp-float.jsx-8d40cfbb9da013dc{right:30px}}@media (prefers-reduced-motion:reduce){.app-promo-panel.jsx-8d40cfbb9da013dc,.app-discount-float.jsx-8d40cfbb9da013dc,.whatsapp-float.jsx-8d40cfbb9da013dc{transition:none}.whatsapp-float__pulse.jsx-8d40cfbb9da013dc{animation:none}}'
            }, void 0, false, void 0, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true);
};
_s(WhatsappFloat, "UhNlxuoQwkyEb6H2/zC3dK1T6Pc=");
_c = WhatsappFloat;
const __TURBOPACK__default__export__ = WhatsappFloat;
var _c;
__turbopack_context__.k.register(_c, "WhatsappFloat");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/I18nProvider.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>I18nProvider
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/react-i18next/dist/es/index.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$I18nextProvider$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-i18next/dist/es/I18nextProvider.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$i18next$2f$dist$2f$esm$2f$i18next$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/i18next/dist/esm/i18next.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$i18nConfig$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/i18nConfig.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
function I18nProvider(param) {
    let { children } = param;
    _s();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "I18nProvider.useEffect": ()=>{
            // Restore saved language on client mount
            try {
                const savedLang = localStorage.getItem("sobarbazar_language");
                if (savedLang && savedLang !== __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$i18next$2f$dist$2f$esm$2f$i18next$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].language) {
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$i18next$2f$dist$2f$esm$2f$i18next$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].changeLanguage(savedLang);
                }
            } catch (_) {}
        }
    }["I18nProvider.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$i18next$2f$dist$2f$es$2f$I18nextProvider$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["I18nextProvider"], {
        i18n: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$i18next$2f$dist$2f$esm$2f$i18next$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        children: children
    }, void 0, false, {
        fileName: "[project]/src/components/I18nProvider.jsx",
        lineNumber: 18,
        columnNumber: 10
    }, this);
}
_s(I18nProvider, "OD7bBpZva5O2jO+Puf00hKivP7c=");
_c = I18nProvider;
var _c;
__turbopack_context__.k.register(_c, "I18nProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_4da09db8._.js.map