module.exports = [
"[project]/.next-internal/server/app/sitemap.xml/route/actions.js [app-rsc] (server actions loader, ecmascript)", ((__turbopack_context__, module, exports) => {

}),
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/path [external] (path, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("path", () => require("path"));

module.exports = mod;
}),
"[externals]/crypto [external] (crypto, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),
"[project]/src/lib/api-origin.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "API_ORIGIN",
    ()=>API_ORIGIN,
    "API_V1_ORIGIN",
    ()=>API_V1_ORIGIN
]);
const localOrigin = ("TURBOPACK compile-time value", "http://localhost:8000") || ("TURBOPACK compile-time value", "https://api.hetdcl.com") || "http://localhost:8000";
const API_ORIGIN = ("TURBOPACK compile-time falsy", 0) ? "TURBOPACK unreachable" : localOrigin;
const API_V1_ORIGIN = `${API_ORIGIN}/api/v1.0`;
}),
"[project]/src/lib/product-url.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getProductIdFromSlug",
    ()=>getProductIdFromSlug,
    "getProductUrl",
    ()=>getProductUrl
]);
function slugify(value, fallback) {
    const slug = String(value ?? "").normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase()// Keep Bangla characters too; many marketplace products are Bangla-only.
    .replace(/[^a-z0-9\u0980-\u09ff]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 96);
    return slug || fallback;
}
function getProductUrl(product) {
    const id = product?.id;
    if (id == null) return "/shop";
    return `/shop/${slugify(product?.store?.name, "store")}/${slugify(product?.name, "product")}-${id}`;
}
function getProductIdFromSlug(productSlug) {
    const match = String(productSlug ?? "").match(/-(\d+)$/);
    return match?.[1] ?? null;
}
}),
"[project]/src/lib/shopping-guides.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "shoppingGuides",
    ()=>shoppingGuides
]);
const shoppingGuides = [
    {
        slug: "online-grocery-shopping-bangladesh",
        categoryId: "10",
        categoryDescription: "Shop groceries online in Bangladesh. Compare pack sizes and prices, and see delivery charges at checkout. অনলাইনে গ্রোসারি পণ্যের দাম দেখুন।",
        title: "বাংলাদেশে অনলাইনে গ্রোসারি কেনার গাইড",
        description: "প্যাকের ওজন, একক দাম ও ডেলিভারি খরচ মিলিয়ে গ্রোসারি কিনুন।",
        sections: [
            [
                "একই পরিমাণের দাম তুলনা করুন",
                "৫০০ গ্রামের প্যাকের দাম দ্বিগুণ করে ১ কেজির প্যাকের সঙ্গে তুলনা করুন। অফারে একাধিক প্যাক থাকলে মোট ওজন দেখে প্রতি কেজির খরচ বের করুন।"
            ],
            [
                "লেবেল ও সংরক্ষণের নিয়ম দেখুন",
                "খাবারের উপাদান, অ্যালার্জির তথ্য এবং সংরক্ষণের নিয়ম দেখুন। পণ্য হাতে পাওয়ার পর ব্যবহারের আগে সিল ও মেয়াদ দেখে নিন।"
            ],
            [
                "অর্ডারের মোট খরচ দেখুন",
                "কার্টে প্যাকের সাইজ ও সংখ্যা মিলিয়ে নিন। ঠিকানা দেওয়ার পর ডেলিভারি চার্জসহ মোট দাম দেখে অর্ডার নিশ্চিত করুন।"
            ]
        ]
    },
    {
        slug: "buying-electronics-online-bangladesh",
        categoryId: "12",
        categoryDescription: "Shop electronics online in Bangladesh. Compare models, specifications and prices before ordering. অনলাইনে ইলেকট্রনিকস পণ্যের দাম দেখুন।",
        title: "বাংলাদেশে অনলাইনে ইলেকট্রনিকস কেনার গাইড",
        description: "চার্জার বা কেবল কেনার আগে মডেল, সামঞ্জস্য ও ওয়ারেন্টি যাচাই করুন।",
        sections: [
            [
                "মডেল নম্বর মিলিয়ে নিন",
                "একই সিরিজের পণ্যে ক্ষমতা বা পোর্ট আলাদা হতে পারে। মডেল নম্বর দেখে কার্টে সঠিক ভ্যারিয়েন্ট যোগ করুন।"
            ],
            [
                "ডিভাইসের সঙ্গে সামঞ্জস্য যাচাই করুন",
                "চার্জার কিনলে ফোনের সমর্থিত চার্জিং স্ট্যান্ডার্ড ও ওয়াট দেখুন। কেবল কিনলে দুই প্রান্তের কানেক্টর, দৈর্ঘ্য ও ডেটা ট্রান্সফার সমর্থন মিলিয়ে নিন।"
            ],
            [
                "বক্সের ভেতরের জিনিস ও ওয়ারেন্টি দেখুন",
                "কেবল বা অ্যাডাপ্টার সঙ্গে আছে কি না বিবরণে দেখুন। ওয়ারেন্টি উল্লেখ থাকলে মেয়াদ ও সেবা কে দেবে তা দেখে নিন। অস্পষ্ট হলে অর্ডারের আগে যোগাযোগ করুন।"
            ]
        ]
    }
];
}),
"[project]/src/app/sitemap.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>sitemap,
    "revalidate",
    ()=>revalidate
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2d$origin$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/api-origin.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$product$2d$url$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/product-url.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$shopping$2d$guides$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/shopping-guides.js [app-route] (ecmascript)");
;
;
;
const SITE_URL = "https://www.sobarbazarbd.com";
const revalidate = 3600;
async function fetchAll(url) {
    const items = [];
    let next = url;
    const visited = new Set();
    const origin = new URL(url).origin;
    while(next){
        if (visited.has(next)) throw new Error(`Repeated sitemap page: ${next}`);
        visited.add(next);
        const response = await fetch(next, {
            next: {
                revalidate
            },
            signal: AbortSignal.timeout(10000)
        });
        if (!response.ok) throw new Error(`Sitemap API returned ${response.status}: ${next}`);
        const payload = await response.json();
        const container = Array.isArray(payload.data) ? null : payload.data;
        const results = Array.isArray(payload.data) ? payload.data : container?.results ?? payload.results;
        if (!Array.isArray(results)) throw new Error(`Invalid sitemap response: ${next}`);
        items.push(...results);
        const nextPage = container?.next ?? payload.next;
        const nextUrl = nextPage ? new URL(nextPage, next) : null;
        // Pagination may advertise a different scheme behind a reverse proxy.
        next = nextUrl ? origin + nextUrl.pathname + nextUrl.search : null;
    }
    return items;
}
function validDate(value) {
    if (!value) return undefined;
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? undefined : date;
}
function uniqueRoutes(routes) {
    const seen = new Set();
    return routes.filter((route)=>{
        if (seen.has(route.url)) return false;
        seen.add(route.url);
        return true;
    });
}
async function sitemap() {
    const staticRouteDefinitions = [
        {
            path: "/",
            priority: 1,
            changeFrequency: "daily"
        },
        {
            path: "/shop",
            priority: 0.9,
            changeFrequency: "daily"
        },
        {
            path: "/exclusive",
            priority: 0.9,
            changeFrequency: "daily"
        },
        {
            path: "/rokomari",
            priority: 0.8,
            changeFrequency: "daily"
        },
        {
            path: "/vendor",
            priority: 0.7,
            changeFrequency: "weekly"
        },
        {
            path: "/blog",
            priority: 0.6,
            changeFrequency: "weekly"
        },
        {
            path: "/about-us",
            priority: 0.5,
            changeFrequency: "monthly"
        },
        {
            path: "/contact",
            priority: 0.5,
            changeFrequency: "monthly"
        },
        {
            path: "/become-seller",
            priority: 0.5,
            changeFrequency: "monthly"
        },
        {
            path: "/privacy-policy",
            priority: 0.3,
            changeFrequency: "yearly"
        },
        {
            path: "/return-policy",
            priority: 0.3,
            changeFrequency: "yearly"
        },
        {
            path: "/terms-conditions",
            priority: 0.3,
            changeFrequency: "yearly"
        }
    ];
    const staticRoutes = staticRouteDefinitions.map(({ path, ...entry })=>({
            url: `${SITE_URL}${path}`,
            ...entry
        }));
    const [products, categories, exclusiveProducts, stores] = await Promise.all([
        fetchAll(`${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2d$origin$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["API_V1_ORIGIN"]}/customers/products/?pagination=1&page_size=100`),
        fetchAll(`${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2d$origin$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["API_V1_ORIGIN"]}/stores/categories/?pagination=0`),
        fetchAll(`${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2d$origin$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["API_V1_ORIGIN"]}/customers/exclusive/?page_size=100`),
        fetchAll(`${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2d$origin$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["API_V1_ORIGIN"]}/stores/public/`)
    ]);
    const productRoutes = products.filter((item)=>item.id != null).map((item)=>({
            url: `${SITE_URL}${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$product$2d$url$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getProductUrl"])(item)}`,
            lastModified: validDate(item.updated_at ?? item.created_at),
            changeFrequency: "weekly",
            priority: 0.8
        }));
    const categoryRoutes = categories.filter((item)=>item.id != null).map((item)=>({
            url: `${SITE_URL}/category/${item.id}`,
            lastModified: validDate(item.updated_at ?? item.created_at),
            changeFrequency: "weekly",
            priority: 0.7
        }));
    const subcategoryRoutes = categories.flatMap((category)=>(category.subcategories ?? []).filter((subcategory)=>category.id != null && subcategory.id != null).map((subcategory)=>({
                url: `${SITE_URL}/category/${category.id}?subcategory=${subcategory.id}`,
                lastModified: validDate(subcategory.updated_at ?? subcategory.created_at ?? category.updated_at ?? category.created_at),
                changeFrequency: "weekly",
                priority: 0.65
            })));
    const exclusiveRoutes = exclusiveProducts.filter((item)=>item.id != null).map((item)=>({
            url: `${SITE_URL}/exclusive/${item.id}`,
            lastModified: validDate(item.updated_at ?? item.created_at),
            changeFrequency: "weekly",
            priority: 0.8
        }));
    const storeRoutes = stores.filter((item)=>item.id != null).map((item)=>({
            url: `${SITE_URL}/shop?store=${item.id}`,
            lastModified: validDate(item.updated_at ?? item.created_at),
            changeFrequency: "weekly",
            priority: 0.6
        }));
    return uniqueRoutes([
        ...staticRoutes,
        ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$shopping$2d$guides$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["shoppingGuides"].map(({ slug })=>({
                url: `${SITE_URL}/blog/${slug}`
            })),
        ...productRoutes,
        ...categoryRoutes,
        ...subcategoryRoutes,
        ...exclusiveRoutes,
        ...storeRoutes
    ]);
}
}),
"[project]/src/app/sitemap--route-entry.js [app-route] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$sitemap$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/sitemap.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$metadata$2f$resolve$2d$route$2d$data$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/metadata/resolve-route-data.js [app-route] (ecmascript)");
;
;
;
const sitemapModule = {
    ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$sitemap$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__
};
const handler = sitemapModule.default;
const generateSitemaps = sitemapModule.generateSitemaps;
const contentType = "application/xml";
const cacheControl = "public, max-age=0, must-revalidate";
const fileType = "sitemap";
if (typeof handler !== 'function') {
    throw new Error('Default export is missing in "./sitemap.ts"');
}
async function GET(_, ctx) {
    const { __metadata_id__: id, ...params } = await ctx.params || {};
    const hasXmlExtension = id ? id.endsWith('.xml') : false;
    if (id && !hasXmlExtension) {
        return new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"]('Not Found', {
            status: 404
        });
    }
    if (("TURBOPACK compile-time value", "development") !== 'production' && sitemapModule.generateSitemaps) {
        const sitemaps = await sitemapModule.generateSitemaps();
        for (const item of sitemaps){
            if (item?.id == null) {
                throw new Error('id property is required for every item returned from generateSitemaps');
            }
        }
    }
    const targetId = id && hasXmlExtension ? id.slice(0, -4) : undefined;
    const data = await handler({
        id: targetId
    });
    const content = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$metadata$2f$resolve$2d$route$2d$data$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["resolveRouteData"])(data, fileType);
    return new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"](content, {
        headers: {
            'Content-Type': contentType,
            'Cache-Control': cacheControl
        }
    });
}
;
}),
"[project]/src/app/sitemap--route-entry.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$sitemap$2d2d$route$2d$entry$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["GET"],
    "revalidate",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$sitemap$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["revalidate"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$sitemap$2d2d$route$2d$entry$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/app/sitemap--route-entry.js [app-route] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$sitemap$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/sitemap.ts [app-route] (ecmascript)");
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__eaf856cc._.js.map