(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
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
"[project]/src/components/HeroSection2.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$OptimizedImage$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/OptimizedImage.jsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
const defaultSlides = [
    {
        id: 1,
        image: "/assets/images/thumbs/banner-img1.png",
        link: "/shop",
        alt: "Daily Grocery Order and Get Express Delivery"
    },
    {
        id: 2,
        image: "/assets/images/thumbs/banner-img3.png",
        link: "/shop",
        alt: "Fresh Products Delivered to Your Doorstep"
    },
    {
        id: 3,
        image: "/assets/images/thumbs/banner-img2.png",
        link: "/shop",
        alt: "Best Deals on Fresh Produce"
    }
];
const defaultPromos = [
    {
        id: 1,
        image: "/assets/images/thumbs/banner-three-img1.png",
        link: "/shop",
        alt: "Promo Banner 1"
    },
    {
        id: 2,
        image: "/assets/images/thumbs/banner-three-img2.png",
        link: "/shop",
        alt: "Promo Banner 2"
    },
    {
        id: 3,
        image: "/assets/images/thumbs/banner-three-img3.png",
        link: "/shop",
        alt: "Promo Banner 3"
    },
    {
        id: 4,
        image: "/assets/images/thumbs/banner-two-img.png",
        link: "/shop",
        alt: "Promo Banner 4"
    }
];
const sideAd = {
    image: "/assets/images/thumbs/hero-side-new-arrival.png",
    link: "/shop",
    alt: "New Arrival"
};
const HeroSection2 = (param)=>{
    let { section, gridSection, sideSection, slideDuration = 5000 } = param;
    var _sideSection_banner_items;
    _s();
    const slides = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "HeroSection2.useMemo[slides]": ()=>section ? (section.banner_items || []).map({
                "HeroSection2.useMemo[slides]": (item)=>({
                        id: item.id,
                        image: item.image,
                        link: item.link_url || "/shop",
                        target: item.link_target || "_self",
                        alt: item.title || "Banner"
                    })
            }["HeroSection2.useMemo[slides]"]) : defaultSlides.map({
                "HeroSection2.useMemo[slides]": (slide)=>({
                        ...slide,
                        link: "/shop"
                    })
            }["HeroSection2.useMemo[slides]"])
    }["HeroSection2.useMemo[slides]"], [
        section
    ]);
    const promos = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "HeroSection2.useMemo[promos]": ()=>gridSection ? (gridSection.banner_items || []).slice(0, 4).map({
                "HeroSection2.useMemo[promos]": (item)=>({
                        id: "promo-".concat(item.id),
                        image: item.image,
                        link: item.link_url || "/shop",
                        target: item.link_target || "_self",
                        alt: item.title || "Promo"
                    })
            }["HeroSection2.useMemo[promos]"]) : defaultPromos
    }["HeroSection2.useMemo[promos]"], [
        gridSection
    ]);
    const sideBanner = sideSection ? ((_sideSection_banner_items = sideSection.banner_items) === null || _sideSection_banner_items === void 0 ? void 0 : _sideSection_banner_items[0]) ? {
        image: sideSection.banner_items[0].image,
        link: sideSection.banner_items[0].link_url || "/shop",
        target: sideSection.banner_items[0].link_target || "_self",
        alt: sideSection.banner_items[0].title
    } : null : sideAd;
    const [activeIndex, setActiveIndex] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "HeroSection2.useEffect": ()=>{
            setActiveIndex(0);
        }
    }["HeroSection2.useEffect"], [
        slides.length
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "HeroSection2.useEffect": ()=>{
            if (slides.length <= 1) return undefined;
            const timer = setInterval({
                "HeroSection2.useEffect.timer": ()=>{
                    setActiveIndex({
                        "HeroSection2.useEffect.timer": (current)=>(current + 1) % slides.length
                    }["HeroSection2.useEffect.timer"]);
                }
            }["HeroSection2.useEffect.timer"], Math.max(slideDuration, 3500));
            return ({
                "HeroSection2.useEffect": ()=>clearInterval(timer)
            })["HeroSection2.useEffect"];
        }
    }["HeroSection2.useEffect"], [
        slideDuration,
        slides.length
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: "hero2",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "container container-lg",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "hero2__wrapper",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "hero2__slider",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "hero2__slider-inner",
                            children: [
                                slides.map((slide, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        href: slide.link,
                                        target: slide.target,
                                        rel: slide.target === "_blank" ? "noopener noreferrer" : undefined,
                                        className: "hero2__slide ".concat(index === activeIndex ? "is-active" : ""),
                                        "aria-hidden": index !== activeIndex,
                                        tabIndex: index === activeIndex ? 0 : -1,
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$OptimizedImage$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            src: slide.image,
                                            width: 1200,
                                            height: 500,
                                            sizes: "(max-width: 767px) 100vw, 65vw",
                                            priority: index === 0,
                                            loading: index === 0 ? "eager" : "lazy",
                                            alt: slide.alt,
                                            className: "hero2__slide-img"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/HeroSection2.jsx",
                                            lineNumber: 129,
                                            columnNumber: 19
                                        }, ("TURBOPACK compile-time value", void 0))
                                    }, slide.id, false, {
                                        fileName: "[project]/src/components/HeroSection2.jsx",
                                        lineNumber: 118,
                                        columnNumber: 17
                                    }, ("TURBOPACK compile-time value", void 0))),
                                slides.length > 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "hero2__dots",
                                    "aria-label": "Banner slider",
                                    children: slides.map((slide, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            className: "hero2__dot ".concat(index === activeIndex ? "is-active" : ""),
                                            "aria-label": "Show banner ".concat(index + 1),
                                            "aria-current": index === activeIndex ? "true" : undefined,
                                            onClick: ()=>setActiveIndex(index)
                                        }, slide.id, false, {
                                            fileName: "[project]/src/components/HeroSection2.jsx",
                                            lineNumber: 145,
                                            columnNumber: 21
                                        }, ("TURBOPACK compile-time value", void 0)))
                                }, void 0, false, {
                                    fileName: "[project]/src/components/HeroSection2.jsx",
                                    lineNumber: 143,
                                    columnNumber: 17
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/HeroSection2.jsx",
                            lineNumber: 116,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0))
                    }, void 0, false, {
                        fileName: "[project]/src/components/HeroSection2.jsx",
                        lineNumber: 115,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "hero2__side",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "hero2__promos",
                                style: promos.length ? {
                                    aspectRatio: "1",
                                    width: "100%",
                                    gridTemplateRows: "repeat(2, minmax(0, 1fr))"
                                } : undefined,
                                children: promos.slice(0, 4).map((promo)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        href: promo.link,
                                        target: promo.target,
                                        rel: promo.target === "_blank" ? "noopener noreferrer" : undefined,
                                        className: "hero2__promo-card",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$OptimizedImage$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            src: promo.image,
                                            width: 600,
                                            height: 600,
                                            sizes: "(max-width: 991px) 50vw, 200px",
                                            alt: promo.alt,
                                            className: "hero2__promo-img"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/HeroSection2.jsx",
                                            lineNumber: 171,
                                            columnNumber: 19
                                        }, ("TURBOPACK compile-time value", void 0))
                                    }, promo.id, false, {
                                        fileName: "[project]/src/components/HeroSection2.jsx",
                                        lineNumber: 164,
                                        columnNumber: 17
                                    }, ("TURBOPACK compile-time value", void 0)))
                            }, void 0, false, {
                                fileName: "[project]/src/components/HeroSection2.jsx",
                                lineNumber: 162,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0)),
                            sideBanner && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                href: sideBanner.link,
                                target: sideBanner.target,
                                rel: sideBanner.target === "_blank" ? "noopener noreferrer" : undefined,
                                className: "hero2__side-ad",
                                style: {
                                    aspectRatio: "780 / 300",
                                    flex: "none"
                                },
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$OptimizedImage$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    src: sideBanner.image,
                                    width: 780,
                                    height: 300,
                                    sizes: "(max-width: 991px) 100vw, 390px",
                                    alt: sideBanner.alt,
                                    className: "hero2__side-ad-img"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/HeroSection2.jsx",
                                    lineNumber: 184,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0))
                            }, void 0, false, {
                                fileName: "[project]/src/components/HeroSection2.jsx",
                                lineNumber: 183,
                                columnNumber: 28
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/HeroSection2.jsx",
                        lineNumber: 161,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/HeroSection2.jsx",
                lineNumber: 114,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0))
        }, void 0, false, {
            fileName: "[project]/src/components/HeroSection2.jsx",
            lineNumber: 113,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/src/components/HeroSection2.jsx",
        lineNumber: 112,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_s(HeroSection2, "RId9U+w3lomgw9wPPGbBksJ4a2I=");
_c = HeroSection2;
const __TURBOPACK__default__export__ = HeroSection2;
var _c;
__turbopack_context__.k.register(_c, "HeroSection2");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/data/categoryData.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Static category data for Rokomari ecommerce layout
__turbopack_context__.s([
    "categoryData",
    ()=>categoryData,
    "getAllCategoryNames",
    ()=>getAllCategoryNames,
    "getAllCategorySlugs",
    ()=>getAllCategorySlugs,
    "getCategoryById",
    ()=>getCategoryById,
    "getCategoryBySlug",
    ()=>getCategoryBySlug
]);
const categoryData = [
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
const getCategoryBySlug = (slug)=>{
    return categoryData.find((category)=>category.slug === slug);
};
const getCategoryById = (id)=>{
    return categoryData.find((category)=>category.id === id);
};
const getAllCategoryNames = ()=>{
    return categoryData.map((category)=>category.name);
};
const getAllCategorySlugs = ()=>{
    return categoryData.map((category)=>category.slug);
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/CategoryGrid.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/image.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$categoryData$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/categoryData.js [app-client] (ecmascript)");
"use client";
;
;
;
;
;
// Map common category name keywords to Phosphor icons
const getIconForCategory = function() {
    let name = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "";
    const n = name.toLowerCase();
    if (n.includes("book") || n.includes("stationery") || n.includes("education")) return "ph ph-book-open";
    if (n.includes("electronic") || n.includes("laptop") || n.includes("computer")) return "ph ph-laptop";
    if (n.includes("mobile") || n.includes("phone") || n.includes("tablet")) return "ph ph-device-mobile";
    if (n.includes("fashion") || n.includes("clothing") || n.includes("shirt") || n.includes("dress")) return "ph ph-t-shirt";
    if (n.includes("home") || n.includes("kitchen") || n.includes("furniture")) return "ph ph-house";
    if (n.includes("sport") || n.includes("fitness") || n.includes("gym")) return "ph ph-basketball";
    if (n.includes("beauty") || n.includes("cosmetic") || n.includes("skincare")) return "ph ph-sparkle";
    if (n.includes("toy") || n.includes("game") || n.includes("kids") || n.includes("children")) return "ph ph-game-controller";
    if (n.includes("health") || n.includes("medicine") || n.includes("pharmacy")) return "ph ph-heart";
    if (n.includes("bag") || n.includes("luggage") || n.includes("travel")) return "ph ph-handbag";
    if (n.includes("automotive") || n.includes("car") || n.includes("vehicle")) return "ph ph-car";
    if (n.includes("food") || n.includes("grocery") || n.includes("organic")) return "ph ph-shopping-cart";
    if (n.includes("jewel") || n.includes("watch") || n.includes("accessory") || n.includes("accessories")) return "ph ph-watch";
    if (n.includes("tool") || n.includes("hardware")) return "ph ph-wrench";
    if (n.includes("pet") || n.includes("animal")) return "ph ph-paw-print";
    if (n.includes("music") || n.includes("instrument")) return "ph ph-music-note";
    if (n.includes("camera") || n.includes("photo")) return "ph ph-camera";
    if (n.includes("baby") || n.includes("infant")) return "ph ph-baby";
    return "ph ph-package";
};
const CategoryGrid = (param)=>{
    let { title = "Shop by Categories", categories = [] } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: "rokomari-categories py-80 bg-gray-50",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "container container-lg",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "row",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "col-12",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "section-heading text-center mb-60",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "section-heading__inner position-relative d-inline-block",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                            className: "section-heading__title text-heading fw-bold mb-3",
                                            children: title
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/CategoryGrid.jsx",
                                            lineNumber: 40,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "section-heading__line position-absolute bottom-0 start-50 translate-middle-x"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/CategoryGrid.jsx",
                                            lineNumber: 43,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/CategoryGrid.jsx",
                                    lineNumber: 39,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "section-heading__desc text-gray-600 mt-3 fs-18",
                                    children: "Discover our wide range of product categories"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/CategoryGrid.jsx",
                                    lineNumber: 45,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/CategoryGrid.jsx",
                            lineNumber: 38,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0))
                    }, void 0, false, {
                        fileName: "[project]/src/components/CategoryGrid.jsx",
                        lineNumber: 37,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0))
                }, void 0, false, {
                    fileName: "[project]/src/components/CategoryGrid.jsx",
                    lineNumber: 36,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "categories-wrapper",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "row g-4",
                        children: (categories.length > 0 ? categories : __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$categoryData$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["categoryData"]).map((category, index)=>{
                            const isApi = categories.length > 0;
                            const id = isApi ? category.droploo_id : category.id;
                            const name = category.name;
                            const href = isApi ? "/rokomari?category=".concat(category.droploo_id, "#all-products") : "/rokomari?category=".concat(category.slug);
                            const icon = isApi ? getIconForCategory(name) : category.icon;
                            const itemCount = isApi ? null : category.itemCount;
                            const imageUrl = isApi ? category.image_url : null;
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "col-xl-2 col-lg-3 col-md-4 col-sm-6 col-6",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    href: href,
                                    className: "rokomari-category-card text-decoration-none d-block",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "category-card__inner bg-white rounded-20 p-4 h-100 text-center position-relative overflow-hidden",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "category-bg-pattern position-absolute inset-0"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/CategoryGrid.jsx",
                                                lineNumber: 73,
                                                columnNumber: 23
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "position-relative z-2",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "category-card__icon-wrapper mb-3 position-relative d-flex align-items-center justify-content-center mx-auto",
                                                        style: {
                                                            width: 90,
                                                            height: 90
                                                        },
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "category-card__icon-bg position-absolute inset-0 rounded-circle"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/CategoryGrid.jsx",
                                                                lineNumber: 81,
                                                                columnNumber: 27
                                                            }, ("TURBOPACK compile-time value", void 0)),
                                                            imageUrl ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                                src: imageUrl,
                                                                alt: name,
                                                                loading: "lazy",
                                                                className: "position-relative z-1 rounded-circle",
                                                                style: {
                                                                    width: "100%",
                                                                    height: "100%",
                                                                    objectFit: "cover"
                                                                },
                                                                onError: (e)=>{
                                                                    e.currentTarget.style.display = "none";
                                                                    const fallback = e.currentTarget.nextElementSibling;
                                                                    if (fallback) fallback.style.display = "inline-block";
                                                                }
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/CategoryGrid.jsx",
                                                                lineNumber: 83,
                                                                columnNumber: 29
                                                            }, ("TURBOPACK compile-time value", void 0)) : null,
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                                className: "".concat(icon, " category-card__icon position-relative z-1"),
                                                                style: {
                                                                    display: imageUrl ? "none" : "inline-block"
                                                                }
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/CategoryGrid.jsx",
                                                                lineNumber: 100,
                                                                columnNumber: 27
                                                            }, ("TURBOPACK compile-time value", void 0))
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/CategoryGrid.jsx",
                                                        lineNumber: 77,
                                                        columnNumber: 25
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h6", {
                                                        className: "category-card__title text-heading mb-2 fw-semibold",
                                                        children: name
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/CategoryGrid.jsx",
                                                        lineNumber: 106,
                                                        columnNumber: 25
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    itemCount && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "category-card__count",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "text-gray-500 small",
                                                                children: itemCount
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/CategoryGrid.jsx",
                                                                lineNumber: 112,
                                                                columnNumber: 29
                                                            }, ("TURBOPACK compile-time value", void 0)),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "text-gray-400 small ms-1",
                                                                children: "items"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/CategoryGrid.jsx",
                                                                lineNumber: 113,
                                                                columnNumber: 29
                                                            }, ("TURBOPACK compile-time value", void 0))
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/CategoryGrid.jsx",
                                                        lineNumber: 111,
                                                        columnNumber: 27
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "category-card__arrow position-absolute top-50 end-0 translate-middle-y me-3",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                            className: "ph ph-arrow-right text-main fs-5"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/CategoryGrid.jsx",
                                                            lineNumber: 119,
                                                            columnNumber: 27
                                                        }, ("TURBOPACK compile-time value", void 0))
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/CategoryGrid.jsx",
                                                        lineNumber: 118,
                                                        columnNumber: 25
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/CategoryGrid.jsx",
                                                lineNumber: 76,
                                                columnNumber: 23
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "category-shine position-absolute inset-0"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/CategoryGrid.jsx",
                                                lineNumber: 124,
                                                columnNumber: 23
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/CategoryGrid.jsx",
                                        lineNumber: 71,
                                        columnNumber: 21
                                    }, ("TURBOPACK compile-time value", void 0))
                                }, void 0, false, {
                                    fileName: "[project]/src/components/CategoryGrid.jsx",
                                    lineNumber: 67,
                                    columnNumber: 19
                                }, ("TURBOPACK compile-time value", void 0))
                            }, id, false, {
                                fileName: "[project]/src/components/CategoryGrid.jsx",
                                lineNumber: 66,
                                columnNumber: 17
                            }, ("TURBOPACK compile-time value", void 0));
                        })
                    }, void 0, false, {
                        fileName: "[project]/src/components/CategoryGrid.jsx",
                        lineNumber: 53,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0))
                }, void 0, false, {
                    fileName: "[project]/src/components/CategoryGrid.jsx",
                    lineNumber: 52,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "row mt-5",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "col-12 text-center",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            href: "/shop",
                            className: "btn btn-main-gradient rounded-pill px-5 py-3 fw-semibold d-inline-flex align-items-center gap-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: "View All Categories"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/CategoryGrid.jsx",
                                    lineNumber: 140,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                    className: "ph ph-arrow-right"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/CategoryGrid.jsx",
                                    lineNumber: 141,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/CategoryGrid.jsx",
                            lineNumber: 136,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0))
                    }, void 0, false, {
                        fileName: "[project]/src/components/CategoryGrid.jsx",
                        lineNumber: 135,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0))
                }, void 0, false, {
                    fileName: "[project]/src/components/CategoryGrid.jsx",
                    lineNumber: 134,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0))
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/CategoryGrid.jsx",
            lineNumber: 35,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/src/components/CategoryGrid.jsx",
        lineNumber: 34,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_c = CategoryGrid;
const __TURBOPACK__default__export__ = CategoryGrid;
var _c;
__turbopack_context__.k.register(_c, "CategoryGrid");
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
"[project]/src/components/RokomariStoreEnhanced.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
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
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$slider$2f$dist$2f$es$2f$dev$2f$components$2f$ReactSlider$2f$ReactSlider$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-slider/dist/es/dev/components/ReactSlider/ReactSlider.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-hot-toast/dist/index.mjs [app-client] (ecmascript)");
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
const RokomariStoreEnhanced = (param)=>{
    let { productsData, currentPage = 1, search, categories = [], category: categoryProp, subcategory: subcategoryProp } = param;
    _s();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const searchParams = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSearchParams"])();
    const { addDropshippingToCart } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$CartContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCart"])();
    const [addingId, setAddingId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [searchValue, setSearchValue] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(search || "");
    const [active, setActive] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [priceRange, setPriceRange] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([
        0,
        100000
    ]);
    const [selectedRating, setSelectedRating] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [expandedCats, setExpandedCats] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({});
    const allProducts = (productsData === null || productsData === void 0 ? void 0 : productsData.results) || (Array.isArray(productsData) ? productsData : []);
    var _productsData_count;
    const totalCount = Number((_productsData_count = productsData === null || productsData === void 0 ? void 0 : productsData.count) !== null && _productsData_count !== void 0 ? _productsData_count : allProducts.length);
    const pageSize = 20;
    const totalPages = Math.ceil(totalCount / pageSize);
    // Split products into discount and regular products
    const discountProducts = allProducts.filter((product)=>{
        const hasDiscount = product.selling_price && product.regular_price && Number(product.selling_price) < Number(product.regular_price);
        const discountPercent = product.discount_percentage || (hasDiscount ? Math.round((product.regular_price - product.selling_price) / product.regular_price * 100) : 0);
        return discountPercent > 0;
    });
    const sidebarController = ()=>setActive(!active);
    const minPriceParam = searchParams.get("min_price");
    const maxPriceParam = searchParams.get("max_price");
    const minRatingParam = searchParams.get("min_rating");
    const sortParam = searchParams.get("ordering");
    const categoryParam = searchParams.get("category") || categoryProp;
    const subcategoryParam = searchParams.get("subcategory") || subcategoryProp;
    const handleCategoryClick = (catId)=>{
        const params = new URLSearchParams(searchParams.toString());
        if (String(categoryParam) === String(catId) && !subcategoryParam) {
            params.delete("category");
        } else {
            params.set("category", catId);
            params.delete("subcategory");
        }
        params.delete("page");
        router.push("/rokomari?".concat(params.toString(), "#all-products"));
    };
    const handleSubcategoryClick = (subId, parentId)=>{
        const params = new URLSearchParams(searchParams.toString());
        if (String(subcategoryParam) === String(subId)) {
            params.delete("subcategory");
            params.delete("category");
        } else {
            params.set("subcategory", subId);
            params.set("category", parentId);
        }
        params.delete("page");
        router.push("/rokomari?".concat(params.toString(), "#all-products"));
    };
    const toggleExpand = (catId)=>{
        setExpandedCats((prev)=>({
                ...prev,
                [catId]: !prev[catId]
            }));
    };
    const hasActiveFilters = ()=>{
        return minPriceParam || maxPriceParam || minRatingParam || sortParam || searchParams.get("search") || categoryParam || subcategoryParam;
    };
    const handleClearFilters = ()=>{
        router.push("/rokomari#all-products");
        setSelectedRating(null);
        setPriceRange([
            0,
            100000
        ]);
        setSearchValue("");
    };
    const handleSearch = (e)=>{
        e.preventDefault();
        const params = new URLSearchParams(searchParams.toString());
        if (searchValue) params.set("search", searchValue);
        else params.delete("search");
        params.delete("page");
        router.push("/rokomari?".concat(params.toString()));
    };
    const handleSortChange = (value)=>{
        const params = new URLSearchParams(searchParams.toString());
        if (value) params.set("ordering", value);
        else params.delete("ordering");
        params.delete("page");
        router.push("/rokomari?".concat(params.toString()));
    };
    const handlePriceFilter = (values)=>{
        setPriceRange(values);
        const params = new URLSearchParams(searchParams.toString());
        params.set("min_price", values[0]);
        params.set("max_price", values[1]);
        params.delete("page");
        router.push("/rokomari?".concat(params.toString()));
    };
    const handleRatingFilter = (rating)=>{
        setSelectedRating(rating);
        const params = new URLSearchParams(searchParams.toString());
        if (rating) params.set("min_rating", rating);
        else params.delete("min_rating");
        params.delete("page");
        router.push("/rokomari?".concat(params.toString()));
    };
    const handleAddToCart = async (product)=>{
        if (product === null || product === void 0 ? void 0 : product.is_variable) {
            router.push("/exclusive/".concat(product.id));
            return;
        }
        const unitPrice = Number(product.display_price || product.selling_price || product.regular_price || 0);
        setAddingId(product.id);
        const result = await addDropshippingToCart({
            productId: product.id,
            droplooImageId: null,
            size: "",
            color: "",
            unitPrice,
            quantity: 1
        });
        setAddingId(null);
        if (result.success) {
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$metaPixel$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["trackAddToCart"])({
                contentId: product.id,
                contentName: product.name,
                value: unitPrice,
                quantity: 1,
                product
            });
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dataLayer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["pushAddToCart"])({
                id: product.id,
                name: product.name,
                price: unitPrice,
                quantity: 1,
                category: (product === null || product === void 0 ? void 0 : product.short_description) || ""
            });
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].success("Added to cart!");
        } else {
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].error(result.error || "Failed to add to cart");
        }
    };
    const handlePageChange = (page)=>{
        const params = new URLSearchParams(searchParams.toString());
        params.set("page", page);
        router.push("/rokomari?".concat(params.toString(), "#all-products"), {
            scroll: false
        });
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "RokomariStoreEnhanced.useEffect": ()=>{
            if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
            ;
            if (window.location.hash !== "#all-products") return;
            const timer = window.setTimeout({
                "RokomariStoreEnhanced.useEffect.timer": ()=>{
                    const productsSection = document.getElementById("all-products");
                    if (!productsSection) return;
                    const headerOffset = 110;
                    const targetTop = productsSection.getBoundingClientRect().top + window.scrollY - headerOffset;
                    window.scrollTo({
                        top: Math.max(targetTop, 0),
                        behavior: "smooth"
                    });
                }
            }["RokomariStoreEnhanced.useEffect.timer"], 50);
            return ({
                "RokomariStoreEnhanced.useEffect": ()=>window.clearTimeout(timer)
            })["RokomariStoreEnhanced.useEffect"];
        }
    }["RokomariStoreEnhanced.useEffect"], [
        currentPage,
        allProducts.length
    ]);
    const ProductCard = (param)=>{
        let { product } = param;
        const currentPrice = Number(product.display_price || product.selling_price || product.regular_price || 0);
        const regularPrice = Number(product.regular_price || currentPrice || 0);
        const hasDiscount = regularPrice > 0 && currentPrice > 0 && currentPrice < regularPrice;
        const discountPercent = product.discount_percentage || (hasDiscount ? Math.round((regularPrice - currentPrice) / regularPrice * 100) : 0);
        var _product_stock_quantity, _ref;
        const stockCount = Number((_ref = (_product_stock_quantity = product === null || product === void 0 ? void 0 : product.stock_quantity) !== null && _product_stock_quantity !== void 0 ? _product_stock_quantity : product === null || product === void 0 ? void 0 : product.qty) !== null && _ref !== void 0 ? _ref : 0);
        const inStock = stockCount > 0;
        const imageSrc = product.thumbnail || product.image_url || product.image || "/assets/images/thumbs/product-img1.png";
        const detailUrl = "/exclusive/".concat(product.id);
        const oldPrice = hasDiscount ? regularPrice : null;
        const storeName = "RAKAMARI";
        const isVariable = Boolean(product === null || product === void 0 ? void 0 : product.is_variable);
        const disableAdd = addingId === product.id || !inStock && !isVariable;
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "product-card px-8 py-16 border border-gray-100 hover-border-main-600 rounded-16 position-relative transition-2 h-100",
            children: [
                discountPercent > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "product-card__badge bg-danger-600 px-8 py-4 text-sm text-white position-absolute inset-inline-start-0 inset-block-start-0",
                    children: [
                        "-",
                        discountPercent,
                        "%"
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                    lineNumber: 222,
                    columnNumber: 11
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    href: detailUrl,
                    className: "product-card__thumb flex-center d-block position-relative overflow-hidden rounded-8 bg-gray-50",
                    style: {
                        height: 220
                    },
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                        src: imageSrc,
                        alt: product.name,
                        loading: "lazy",
                        style: {
                            width: "100%",
                            height: "100%",
                            objectFit: "contain",
                            padding: "8px"
                        },
                        onError: (e)=>{
                            e.currentTarget.onerror = null;
                            e.currentTarget.src = "/assets/images/thumbs/product-img1.png";
                        }
                    }, void 0, false, {
                        fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                        lineNumber: 232,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0))
                }, void 0, false, {
                    fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                    lineNumber: 227,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "product-card__content mt-12",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h6", {
                            className: "title text-lg fw-semibold mt-12 mb-8",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                href: detailUrl,
                                className: "link text-line-2",
                                children: product.name
                            }, void 0, false, {
                                fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                lineNumber: 251,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0))
                        }, void 0, false, {
                            fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                            lineNumber: 250,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex-align gap-4",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "text-main-600 text-md d-flex",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                        className: "ph-fill ph-storefront"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                        lineNumber: 258,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0))
                                }, void 0, false, {
                                    fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                    lineNumber: 257,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "text-gray-500 text-xs",
                                    children: [
                                        "By ",
                                        storeName
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                    lineNumber: 260,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                            lineNumber: 256,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex-between gap-8 mt-24 flex-wrap",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "product-card__price",
                                    children: [
                                        oldPrice && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-gray-400 text-md fw-semibold text-decoration-line-through d-block",
                                            children: [
                                                "Tk ",
                                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$money$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatMoney"])(oldPrice)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                            lineNumber: 266,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-heading text-md fw-semibold",
                                            children: [
                                                "Tk ",
                                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$money$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatMoney"])(currentPrice),
                                                " ",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-gray-500 fw-normal",
                                                    children: "/Qty"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                    lineNumber: 272,
                                                    columnNumber: 17
                                                }, ("TURBOPACK compile-time value", void 0))
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                            lineNumber: 270,
                                            columnNumber: 15
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                    lineNumber: 264,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    onClick: ()=>handleAddToCart(product),
                                    disabled: disableAdd,
                                    className: "product-card__cart btn btn-main py-11 px-24 rounded-pill flex-align gap-8",
                                    style: {
                                        pointerEvents: disableAdd ? "none" : "auto",
                                        opacity: disableAdd ? 0.7 : 1
                                    },
                                    children: addingId === product.id ? "Adding..." : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                        children: [
                                            isVariable ? "Select" : inStock ? "Add" : "Out",
                                            " ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                className: "ph ph-shopping-cart"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                lineNumber: 291,
                                                columnNumber: 19
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, void 0, true)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                    lineNumber: 276,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                            lineNumber: 263,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                    lineNumber: 249,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0))
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
            lineNumber: 220,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0));
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            discountProducts.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "rokomari-discount-products py-80 bg-gradient-to-r",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "container container-lg",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "row mb-50",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "col-12",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "discount-section-header position-relative",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "section-heading flex-between align-items-center",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "section-heading__left",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "section-badge mb-2",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "badge bg-danger-gradient text-white px-3 py-2 rounded-pill fw-semibold",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                                        className: "ph ph-fire me-2"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                                        lineNumber: 314,
                                                                        columnNumber: 27
                                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                                    "Hot Deals"
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                                lineNumber: 313,
                                                                columnNumber: 25
                                                            }, ("TURBOPACK compile-time value", void 0))
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                            lineNumber: 312,
                                                            columnNumber: 23
                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                            className: "section-heading__title text-heading fw-bold mb-2",
                                                            children: "Discount Products"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                            lineNumber: 317,
                                                            columnNumber: 23
                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "section-heading__desc text-gray-600 mb-0 fs-18",
                                                            children: "Special offers and discounted items - Limited time only!"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                            lineNumber: 320,
                                                            columnNumber: 23
                                                        }, ("TURBOPACK compile-time value", void 0))
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                    lineNumber: 311,
                                                    columnNumber: 21
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "section-heading__right d-none d-lg-block",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                        href: "#all-products",
                                                        className: "btn btn-outline-main rounded-pill px-4 py-3 fw-semibold d-flex align-items-center gap-2",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                children: "View All Products"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                                lineNumber: 329,
                                                                columnNumber: 25
                                                            }, ("TURBOPACK compile-time value", void 0)),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                                className: "ph ph-arrow-right"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                                lineNumber: 330,
                                                                columnNumber: 25
                                                            }, ("TURBOPACK compile-time value", void 0))
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                        lineNumber: 325,
                                                        columnNumber: 23
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                    lineNumber: 324,
                                                    columnNumber: 21
                                                }, ("TURBOPACK compile-time value", void 0))
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                            lineNumber: 310,
                                            columnNumber: 19
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "section-decoration position-absolute top-0 end-0 d-none d-xl-block",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "decoration-circle decoration-circle-1"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                    lineNumber: 336,
                                                    columnNumber: 21
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "decoration-circle decoration-circle-2"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                    lineNumber: 337,
                                                    columnNumber: 21
                                                }, ("TURBOPACK compile-time value", void 0))
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                            lineNumber: 335,
                                            columnNumber: 19
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                    lineNumber: 309,
                                    columnNumber: 17
                                }, ("TURBOPACK compile-time value", void 0))
                            }, void 0, false, {
                                fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                lineNumber: 308,
                                columnNumber: 15
                            }, ("TURBOPACK compile-time value", void 0))
                        }, void 0, false, {
                            fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                            lineNumber: 307,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "discount-products-grid",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "row g-4",
                                children: discountProducts.slice(0, 8).map((product, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "col-xxl-3 col-lg-4 col-md-6",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ProductCard, {
                                            product: product
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                            lineNumber: 347,
                                            columnNumber: 21
                                        }, ("TURBOPACK compile-time value", void 0))
                                    }, product.id, false, {
                                        fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                        lineNumber: 346,
                                        columnNumber: 19
                                    }, ("TURBOPACK compile-time value", void 0)))
                            }, void 0, false, {
                                fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                lineNumber: 344,
                                columnNumber: 15
                            }, ("TURBOPACK compile-time value", void 0))
                        }, void 0, false, {
                            fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                            lineNumber: 343,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                    lineNumber: 306,
                    columnNumber: 11
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                lineNumber: 305,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                id: "all-products",
                className: "rokomari-all-products py-80",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "side-overlay ".concat(active && "show"),
                        onClick: sidebarController
                    }, void 0, false, {
                        fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                        lineNumber: 358,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "container container-lg",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "row mb-50",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "col-12",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "all-products-header",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "section-heading text-center",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "section-badge mb-3",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "badge bg-main-gradient text-white px-3 py-2 rounded-pill fw-semibold",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                                className: "ph ph-package me-2"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                                lineNumber: 366,
                                                                columnNumber: 23
                                                            }, ("TURBOPACK compile-time value", void 0)),
                                                            "Full Collection"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                        lineNumber: 365,
                                                        columnNumber: 21
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                    lineNumber: 364,
                                                    columnNumber: 19
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                    className: "section-heading__title text-heading fw-bold mb-3",
                                                    children: "All Products"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                    lineNumber: 369,
                                                    columnNumber: 19
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "section-heading__desc text-gray-600 mb-0 fs-18 mx-auto",
                                                    style: {
                                                        maxWidth: '600px'
                                                    },
                                                    children: "Browse our complete product collection with advanced filtering and search options"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                    lineNumber: 372,
                                                    columnNumber: 19
                                                }, ("TURBOPACK compile-time value", void 0))
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                            lineNumber: 363,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0))
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                        lineNumber: 362,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0))
                                }, void 0, false, {
                                    fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                    lineNumber: 361,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0))
                            }, void 0, false, {
                                fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                lineNumber: 360,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "row gy-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "col-xxl-2 col-xl-3 col-lg-4",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "shop-sidebar ".concat(active && "active"),
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    onClick: sidebarController,
                                                    type: "button",
                                                    className: "shop-sidebar__close d-lg-none d-flex w-32 h-32 flex-center border border-gray-100 rounded-circle hover-bg-main-600 position-absolute inset-inline-end-0 me-10 mt-8 hover-text-white hover-border-main-600",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                        className: "ph ph-x"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                        lineNumber: 389,
                                                        columnNumber: 19
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                    lineNumber: 384,
                                                    columnNumber: 17
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "d-flex flex-column gap-12 px-lg-0 px-16 py-lg-0 py-24",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "vendor-card style-two text-center px-16 pb-24 bg-main-50",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                                    src: "/assets/images/thumbs/rokomari-logo.png",
                                                                    alt: "RAKAMARI",
                                                                    className: "vendor-card__logo m-12 mx-auto d-block",
                                                                    style: {
                                                                        width: 120,
                                                                        height: 120,
                                                                        objectFit: "contain",
                                                                        borderRadius: "8px",
                                                                        background: "#fff"
                                                                    },
                                                                    onError: (e)=>{
                                                                        e.target.onerror = null;
                                                                        e.target.src = "/assets/images/thumbs/vendor-logo2.png";
                                                                    }
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                                    lineNumber: 395,
                                                                    columnNumber: 21
                                                                }, ("TURBOPACK compile-time value", void 0)),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                                    className: "vendor-card__title text-18 fw-600 text-heading mb-8",
                                                                    children: "RAKAMARI Store"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                                    lineNumber: 403,
                                                                    columnNumber: 21
                                                                }, ("TURBOPACK compile-time value", void 0)),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                    className: "vendor-card__desc text-gray-500 mb-16",
                                                                    children: "Premium quality products with fast delivery"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                                    lineNumber: 406,
                                                                    columnNumber: 21
                                                                }, ("TURBOPACK compile-time value", void 0)),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "flex-align gap-8 mb-16",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "text-main-600 text-md d-flex",
                                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                                                className: "ph-fill ph-star"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                                                lineNumber: 410,
                                                                                columnNumber: 70
                                                                            }, ("TURBOPACK compile-time value", void 0))
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                                            lineNumber: 410,
                                                                            columnNumber: 23
                                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "text-gray-600 text-xs",
                                                                            children: "4.8 (2.5k Reviews)"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                                            lineNumber: 411,
                                                                            columnNumber: 23
                                                                        }, ("TURBOPACK compile-time value", void 0))
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                                    lineNumber: 409,
                                                                    columnNumber: 21
                                                                }, ("TURBOPACK compile-time value", void 0))
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                            lineNumber: 394,
                                                            columnNumber: 19
                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                        hasActiveFilters() && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                onClick: handleClearFilters,
                                                                className: "btn btn-outline-danger w-100 rounded-pill",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                                        className: "ph ph-x-circle me-8"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                                        lineNumber: 422,
                                                                        columnNumber: 25
                                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                                    "Clear All Filters"
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                                lineNumber: 418,
                                                                columnNumber: 23
                                                            }, ("TURBOPACK compile-time value", void 0))
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                            lineNumber: 417,
                                                            columnNumber: 21
                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                        categories.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "shop-sidebar__box bg-white p-16 border border-gray-100 rounded-8",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h6", {
                                                                    className: "text-lg fw-medium text-heading mb-16",
                                                                    children: "Categories"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                                    lineNumber: 431,
                                                                    columnNumber: 23
                                                                }, ("TURBOPACK compile-time value", void 0)),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                                                    className: "list-unstyled mb-0",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                                            className: "mb-8",
                                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                                onClick: ()=>{
                                                                                    const params = new URLSearchParams(searchParams.toString());
                                                                                    params.delete("category");
                                                                                    params.delete("subcategory");
                                                                                    params.delete("page");
                                                                                    router.push("/rokomari?".concat(params.toString(), "#all-products"));
                                                                                },
                                                                                className: "d-flex align-items-center gap-8 text-sm w-100 text-start border-0 bg-transparent p-0 ".concat(!categoryParam ? "text-main-600 fw-semibold" : "text-gray-700"),
                                                                                children: [
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                                                        className: "ph ph-squares-four"
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                                                        lineNumber: 444,
                                                                                        columnNumber: 29
                                                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                                                    " All Categories"
                                                                                ]
                                                                            }, void 0, true, {
                                                                                fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                                                lineNumber: 434,
                                                                                columnNumber: 27
                                                                            }, ("TURBOPACK compile-time value", void 0))
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                                            lineNumber: 433,
                                                                            columnNumber: 25
                                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                                        categories.map((cat)=>{
                                                                            var _cat_subcategories, _cat_subcategories1;
                                                                            const isCatActive = String(categoryParam) === String(cat.droploo_id);
                                                                            var _expandedCats_cat_droploo_id;
                                                                            const isExpanded = (_expandedCats_cat_droploo_id = expandedCats[cat.droploo_id]) !== null && _expandedCats_cat_droploo_id !== void 0 ? _expandedCats_cat_droploo_id : isCatActive;
                                                                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                                                className: "mb-8",
                                                                                children: [
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                        className: "d-flex align-items-center justify-content-between",
                                                                                        children: [
                                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                                                onClick: ()=>handleCategoryClick(cat.droploo_id),
                                                                                                className: "d-flex align-items-center gap-8 text-sm border-0 bg-transparent p-0 flex-grow-1 text-start ".concat(isCatActive && !subcategoryParam ? "text-main-600 fw-semibold" : "text-gray-700 hover-text-main-600"),
                                                                                                children: [
                                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                                                                        className: "ph ph-tag"
                                                                                                    }, void 0, false, {
                                                                                                        fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                                                                        lineNumber: 457,
                                                                                                        columnNumber: 35
                                                                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                                                                    " ",
                                                                                                    cat.name
                                                                                                ]
                                                                                            }, void 0, true, {
                                                                                                fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                                                                lineNumber: 453,
                                                                                                columnNumber: 33
                                                                                            }, ("TURBOPACK compile-time value", void 0)),
                                                                                            ((_cat_subcategories = cat.subcategories) === null || _cat_subcategories === void 0 ? void 0 : _cat_subcategories.length) > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                                                onClick: ()=>toggleExpand(cat.droploo_id),
                                                                                                className: "border-0 bg-transparent p-0 text-gray-500 ms-4",
                                                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                                                                    className: "ph ph-caret-".concat(isExpanded ? "up" : "down", " text-xs")
                                                                                                }, void 0, false, {
                                                                                                    fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                                                                    lineNumber: 464,
                                                                                                    columnNumber: 37
                                                                                                }, ("TURBOPACK compile-time value", void 0))
                                                                                            }, void 0, false, {
                                                                                                fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                                                                lineNumber: 460,
                                                                                                columnNumber: 35
                                                                                            }, ("TURBOPACK compile-time value", void 0))
                                                                                        ]
                                                                                    }, void 0, true, {
                                                                                        fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                                                        lineNumber: 452,
                                                                                        columnNumber: 31
                                                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                                                    isExpanded && ((_cat_subcategories1 = cat.subcategories) === null || _cat_subcategories1 === void 0 ? void 0 : _cat_subcategories1.length) > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                                                                        className: "list-unstyled ms-16 mt-8 mb-0",
                                                                                        children: cat.subcategories.map((sub)=>{
                                                                                            const isSubActive = String(subcategoryParam) === String(sub.droploo_id);
                                                                                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                                                                className: "mb-6",
                                                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                                                    onClick: ()=>handleSubcategoryClick(sub.droploo_id, cat.droploo_id),
                                                                                                    className: "d-flex align-items-center gap-6 text-sm border-0 bg-transparent p-0 ".concat(isSubActive ? "text-main-600 fw-semibold" : "text-gray-600 hover-text-main-600"),
                                                                                                    children: [
                                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                                                                            className: "ph ph-dot-outline text-xs"
                                                                                                        }, void 0, false, {
                                                                                                            fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                                                                            lineNumber: 478,
                                                                                                            columnNumber: 43
                                                                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                                                                        " ",
                                                                                                        sub.name
                                                                                                    ]
                                                                                                }, void 0, true, {
                                                                                                    fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                                                                    lineNumber: 474,
                                                                                                    columnNumber: 41
                                                                                                }, ("TURBOPACK compile-time value", void 0))
                                                                                            }, sub.droploo_id, false, {
                                                                                                fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                                                                lineNumber: 473,
                                                                                                columnNumber: 39
                                                                                            }, ("TURBOPACK compile-time value", void 0));
                                                                                        })
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                                                        lineNumber: 469,
                                                                                        columnNumber: 33
                                                                                    }, ("TURBOPACK compile-time value", void 0))
                                                                                ]
                                                                            }, cat.droploo_id, true, {
                                                                                fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                                                lineNumber: 451,
                                                                                columnNumber: 29
                                                                            }, ("TURBOPACK compile-time value", void 0));
                                                                        })
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                                    lineNumber: 432,
                                                                    columnNumber: 23
                                                                }, ("TURBOPACK compile-time value", void 0))
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                            lineNumber: 430,
                                                            columnNumber: 21
                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "shop-sidebar__box bg-white p-16 border border-gray-100 rounded-8",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h6", {
                                                                    className: "text-lg fw-medium text-heading mb-16",
                                                                    children: "Search Products"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                                    lineNumber: 494,
                                                                    columnNumber: 21
                                                                }, ("TURBOPACK compile-time value", void 0)),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                                                                    onSubmit: handleSearch,
                                                                    className: "position-relative",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                            type: "text",
                                                                            className: "common-input rounded-pill pe-40",
                                                                            placeholder: "Search products...",
                                                                            value: searchValue,
                                                                            onChange: (e)=>setSearchValue(e.target.value)
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                                            lineNumber: 496,
                                                                            columnNumber: 23
                                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                            type: "submit",
                                                                            className: "input-icon position-absolute top-50 translate-middle-y inset-inline-end-0 me-16 text-xl text-gray-600 hover-text-main-600",
                                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                                                className: "ph ph-magnifying-glass"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                                                lineNumber: 504,
                                                                                columnNumber: 25
                                                                            }, ("TURBOPACK compile-time value", void 0))
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                                            lineNumber: 503,
                                                                            columnNumber: 23
                                                                        }, ("TURBOPACK compile-time value", void 0))
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                                    lineNumber: 495,
                                                                    columnNumber: 21
                                                                }, ("TURBOPACK compile-time value", void 0))
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                            lineNumber: 493,
                                                            columnNumber: 19
                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "shop-sidebar__box bg-white p-16 border border-gray-100 rounded-8",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h6", {
                                                                    className: "text-lg fw-medium text-heading mb-16",
                                                                    children: "Price Range"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                                    lineNumber: 511,
                                                                    columnNumber: 21
                                                                }, ("TURBOPACK compile-time value", void 0)),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "price-range mb-16",
                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$slider$2f$dist$2f$es$2f$dev$2f$components$2f$ReactSlider$2f$ReactSlider$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                                        className: "price-range__slider",
                                                                        thumbClassName: "price-range__thumb",
                                                                        trackClassName: "price-range__track",
                                                                        defaultValue: [
                                                                            minPriceParam || 0,
                                                                            maxPriceParam || 100000
                                                                        ],
                                                                        value: priceRange,
                                                                        onChange: setPriceRange,
                                                                        min: 0,
                                                                        max: 100000,
                                                                        step: 100,
                                                                        renderThumb: (param, state)=>{
                                                                            let { key, ...props } = param;
                                                                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                ...props,
                                                                                className: "price-range__thumb",
                                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                    className: "price-tooltip",
                                                                                    children: [
                                                                                        "৳",
                                                                                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$money$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatMoney"])(state.valueNow)
                                                                                    ]
                                                                                }, void 0, true, {
                                                                                    fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                                                    lineNumber: 525,
                                                                                    columnNumber: 29
                                                                                }, void 0)
                                                                            }, key, false, {
                                                                                fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                                                lineNumber: 524,
                                                                                columnNumber: 27
                                                                            }, void 0);
                                                                        }
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                                        lineNumber: 513,
                                                                        columnNumber: 23
                                                                    }, ("TURBOPACK compile-time value", void 0))
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                                    lineNumber: 512,
                                                                    columnNumber: 21
                                                                }, ("TURBOPACK compile-time value", void 0)),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "flex-between gap-8 mb-20",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "w-50 text-center py-6 text-gray-600 fw-500",
                                                                            children: [
                                                                                "à§³",
                                                                                priceRange[0]
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                                            lineNumber: 531,
                                                                            columnNumber: 23
                                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "w-50 text-center py-6 text-gray-600 fw-500",
                                                                            children: [
                                                                                "à§³",
                                                                                priceRange[1]
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                                            lineNumber: 532,
                                                                            columnNumber: 23
                                                                        }, ("TURBOPACK compile-time value", void 0))
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                                    lineNumber: 530,
                                                                    columnNumber: 21
                                                                }, ("TURBOPACK compile-time value", void 0)),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                    onClick: ()=>handlePriceFilter(priceRange),
                                                                    className: "btn btn-main rounded-pill w-100",
                                                                    children: "Apply Filter"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                                    lineNumber: 534,
                                                                    columnNumber: 21
                                                                }, ("TURBOPACK compile-time value", void 0))
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                            lineNumber: 510,
                                                            columnNumber: 19
                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "shop-sidebar__box bg-white p-16 border border-gray-100 rounded-8",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h6", {
                                                                    className: "text-lg fw-medium text-heading mb-16",
                                                                    children: "Rating"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                                    lineNumber: 544,
                                                                    columnNumber: 21
                                                                }, ("TURBOPACK compile-time value", void 0)),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "d-flex flex-column gap-12",
                                                                    children: [
                                                                        5,
                                                                        4,
                                                                        3,
                                                                        2,
                                                                        1
                                                                    ].map((rating)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "form-check",
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                                    className: "form-check-input border-gray-200",
                                                                                    type: "radio",
                                                                                    name: "rating",
                                                                                    id: "rating-".concat(rating),
                                                                                    checked: selectedRating === rating,
                                                                                    onChange: ()=>handleRatingFilter(rating)
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                                                    lineNumber: 548,
                                                                                    columnNumber: 27
                                                                                }, ("TURBOPACK compile-time value", void 0)),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                                    className: "form-check-label cursor-pointer",
                                                                                    htmlFor: "rating-".concat(rating),
                                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                        className: "d-flex align-items-center gap-8",
                                                                                        children: [
                                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                                className: "d-flex gap-4",
                                                                                                children: [
                                                                                                    1,
                                                                                                    2,
                                                                                                    3,
                                                                                                    4,
                                                                                                    5
                                                                                                ].map((star)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                                        className: "text-15 ".concat(star <= rating ? 'text-warning-600' : 'text-gray-300'),
                                                                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                                                                            className: "ph-fill ph-star"
                                                                                                        }, void 0, false, {
                                                                                                            fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                                                                            lineNumber: 561,
                                                                                                            columnNumber: 37
                                                                                                        }, ("TURBOPACK compile-time value", void 0))
                                                                                                    }, star, false, {
                                                                                                        fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                                                                        lineNumber: 560,
                                                                                                        columnNumber: 35
                                                                                                    }, ("TURBOPACK compile-time value", void 0)))
                                                                                            }, void 0, false, {
                                                                                                fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                                                                lineNumber: 558,
                                                                                                columnNumber: 31
                                                                                            }, ("TURBOPACK compile-time value", void 0)),
                                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                                className: "text-xs text-gray-600",
                                                                                                children: "& Up"
                                                                                            }, void 0, false, {
                                                                                                fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                                                                lineNumber: 565,
                                                                                                columnNumber: 31
                                                                                            }, ("TURBOPACK compile-time value", void 0))
                                                                                        ]
                                                                                    }, void 0, true, {
                                                                                        fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                                                        lineNumber: 557,
                                                                                        columnNumber: 29
                                                                                    }, ("TURBOPACK compile-time value", void 0))
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                                                    lineNumber: 556,
                                                                                    columnNumber: 27
                                                                                }, ("TURBOPACK compile-time value", void 0))
                                                                            ]
                                                                        }, rating, true, {
                                                                            fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                                            lineNumber: 547,
                                                                            columnNumber: 25
                                                                        }, ("TURBOPACK compile-time value", void 0)))
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                                    lineNumber: 545,
                                                                    columnNumber: 21
                                                                }, ("TURBOPACK compile-time value", void 0))
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                            lineNumber: 543,
                                                            columnNumber: 19
                                                        }, ("TURBOPACK compile-time value", void 0))
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                    lineNumber: 392,
                                                    columnNumber: 17
                                                }, ("TURBOPACK compile-time value", void 0))
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                            lineNumber: 383,
                                            columnNumber: 15
                                        }, ("TURBOPACK compile-time value", void 0))
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                        lineNumber: 382,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "col-xxl-10 col-xl-9 col-lg-8",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex-between gap-16 mb-40",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        onClick: sidebarController,
                                                        type: "button",
                                                        className: "shop-filter-btn btn bg-gray-100 text-heading gap-8 py-12 px-16 d-lg-none d-flex",
                                                        children: [
                                                            "Filter ",
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                                className: "ph ph-funnel"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                                lineNumber: 585,
                                                                columnNumber: 26
                                                            }, ("TURBOPACK compile-time value", void 0))
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                        lineNumber: 580,
                                                        columnNumber: 17
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-gray-600",
                                                        children: [
                                                            "Showing ",
                                                            totalCount === 0 ? 0 : (currentPage - 1) * pageSize + 1,
                                                            "-",
                                                            Math.min(currentPage * pageSize, totalCount),
                                                            " of ",
                                                            totalCount,
                                                            " results"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                        lineNumber: 588,
                                                        columnNumber: 17
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex-align gap-16",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "position-relative",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                                className: "common-input rounded-pill px-16 py-10 text-sm cursor-pointer",
                                                                value: sortParam || "",
                                                                onChange: (e)=>handleSortChange(e.target.value),
                                                                style: {
                                                                    minWidth: 150
                                                                },
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                        value: "",
                                                                        children: "Default sorting"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                                        lineNumber: 602,
                                                                        columnNumber: 23
                                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                        value: "name",
                                                                        children: "Name: A-Z"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                                        lineNumber: 603,
                                                                        columnNumber: 23
                                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                        value: "-name",
                                                                        children: "Name: Z-A"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                                        lineNumber: 604,
                                                                        columnNumber: 23
                                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                        value: "regular_price",
                                                                        children: "Price: Low to High"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                                        lineNumber: 605,
                                                                        columnNumber: 23
                                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                        value: "-regular_price",
                                                                        children: "Price: High to Low"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                                        lineNumber: 606,
                                                                        columnNumber: 23
                                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                        value: "-created_at",
                                                                        children: "Newest First"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                                        lineNumber: 607,
                                                                        columnNumber: 23
                                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                        value: "created_at",
                                                                        children: "Oldest First"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                                        lineNumber: 608,
                                                                        columnNumber: 23
                                                                    }, ("TURBOPACK compile-time value", void 0))
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                                lineNumber: 596,
                                                                columnNumber: 21
                                                            }, ("TURBOPACK compile-time value", void 0))
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                            lineNumber: 595,
                                                            columnNumber: 19
                                                        }, ("TURBOPACK compile-time value", void 0))
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                        lineNumber: 593,
                                                        columnNumber: 17
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                lineNumber: 579,
                                                columnNumber: 15
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            allProducts.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "text-center py-80",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                        className: "ph ph-package text-6xl text-gray-300 mb-16"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                        lineNumber: 617,
                                                        columnNumber: 19
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                        className: "text-gray-600 mb-8",
                                                        children: "No products found"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                        lineNumber: 618,
                                                        columnNumber: 19
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-gray-500",
                                                        children: "Try adjusting your search or filters"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                        lineNumber: 619,
                                                        columnNumber: 19
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                lineNumber: 616,
                                                columnNumber: 17
                                            }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "row g-20",
                                                children: allProducts.map((product)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "col-xxl-3 col-xl-4 col-sm-6",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ProductCard, {
                                                            product: product
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                            lineNumber: 625,
                                                            columnNumber: 23
                                                        }, ("TURBOPACK compile-time value", void 0))
                                                    }, product.id, false, {
                                                        fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                        lineNumber: 624,
                                                        columnNumber: 21
                                                    }, ("TURBOPACK compile-time value", void 0)))
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                lineNumber: 622,
                                                columnNumber: 17
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            totalPages > 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "mt-60",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                                    className: "pagination flex-center flex-wrap gap-8",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                            className: "page-item",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                className: "page-link h-48 w-48 flex-center text-xl rounded-8 fw-medium text-neutral-600 border border-gray-100",
                                                                onClick: ()=>currentPage > 1 && handlePageChange(currentPage - 1),
                                                                disabled: currentPage <= 1,
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                                    className: "ph-bold ph-arrow-left"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                                    lineNumber: 640,
                                                                    columnNumber: 25
                                                                }, ("TURBOPACK compile-time value", void 0))
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                                lineNumber: 635,
                                                                columnNumber: 23
                                                            }, ("TURBOPACK compile-time value", void 0))
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                            lineNumber: 634,
                                                            columnNumber: 21
                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                        (()=>{
                                                            const pages = [];
                                                            const renderPage = (num)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                                    className: "page-item ".concat(currentPage === num ? "active" : ""),
                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                        className: "page-link h-48 w-48 flex-center text-md rounded-8 fw-medium text-neutral-600 border border-gray-100",
                                                                        onClick: ()=>handlePageChange(num),
                                                                        children: num
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                                        lineNumber: 649,
                                                                        columnNumber: 27
                                                                    }, ("TURBOPACK compile-time value", void 0))
                                                                }, num, false, {
                                                                    fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                                    lineNumber: 648,
                                                                    columnNumber: 25
                                                                }, ("TURBOPACK compile-time value", void 0));
                                                            const renderDots = (key)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                                    className: "page-item",
                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "page-link h-48 w-48 flex-center text-md text-gray-400 border-0",
                                                                        children: "..."
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                                        lineNumber: 660,
                                                                        columnNumber: 27
                                                                    }, ("TURBOPACK compile-time value", void 0))
                                                                }, key, false, {
                                                                    fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                                    lineNumber: 659,
                                                                    columnNumber: 25
                                                                }, ("TURBOPACK compile-time value", void 0));
                                                            if (totalPages <= 7) {
                                                                for(let i = 1; i <= totalPages; i += 1)pages.push(renderPage(i));
                                                            } else {
                                                                pages.push(renderPage(1));
                                                                if (currentPage > 3) pages.push(renderDots("dots-start"));
                                                                const start = Math.max(2, currentPage - 1);
                                                                const end = Math.min(totalPages - 1, currentPage + 1);
                                                                for(let i = start; i <= end; i += 1)pages.push(renderPage(i));
                                                                if (currentPage < totalPages - 2) pages.push(renderDots("dots-end"));
                                                                pages.push(renderPage(totalPages));
                                                            }
                                                            return pages;
                                                        })(),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                            className: "page-item",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                className: "page-link h-48 w-48 flex-center text-xl rounded-8 fw-medium text-neutral-600 border border-gray-100",
                                                                onClick: ()=>currentPage < totalPages && handlePageChange(currentPage + 1),
                                                                disabled: currentPage >= totalPages,
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                                    className: "ph-bold ph-arrow-right"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                                    lineNumber: 685,
                                                                    columnNumber: 25
                                                                }, ("TURBOPACK compile-time value", void 0))
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                                lineNumber: 680,
                                                                columnNumber: 23
                                                            }, ("TURBOPACK compile-time value", void 0))
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                            lineNumber: 679,
                                                            columnNumber: 21
                                                        }, ("TURBOPACK compile-time value", void 0))
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                    lineNumber: 633,
                                                    columnNumber: 19
                                                }, ("TURBOPACK compile-time value", void 0))
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                                lineNumber: 632,
                                                columnNumber: 17
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                        lineNumber: 577,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                                lineNumber: 380,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                        lineNumber: 359,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/RokomariStoreEnhanced.jsx",
                lineNumber: 357,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true);
};
_s(RokomariStoreEnhanced, "YKRk0PoeZ+rzMR4fDaa0Jh1E2KQ=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSearchParams"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$CartContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCart"]
    ];
});
_c = RokomariStoreEnhanced;
const __TURBOPACK__default__export__ = RokomariStoreEnhanced;
var _c;
__turbopack_context__.k.register(_c, "RokomariStoreEnhanced");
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

//# sourceMappingURL=src_28de9774._.js.map