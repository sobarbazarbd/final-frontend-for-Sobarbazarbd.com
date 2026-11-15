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
"[project]/src/app/sitemap.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>sitemap
]);
const SITE_URL = "https://www.sobarbazarbd.com";
const API_URL = (process.env.API_BASE_URL || "http://localhost:8000/api/v1.0").replace(/\/$/, "");
function getProductUrl(item) {
    const slugify = (value, fallback)=>{
        const slug = String(value ?? "").normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9\u0980-\u09ff]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 96);
        return slug || fallback;
    };
    return `/shop/${slugify(item.store?.name, "store")}/${slugify(item.name, "product")}-${item.id}`;
}
async function fetchAll(url) {
    const items = [];
    let next = url;
    let pageCount = 0;
    while(next && pageCount < 100){
        try {
            const response = await fetch(next, {
                next: {
                    revalidate: 86400
                },
                signal: AbortSignal.timeout(10000)
            });
            if (!response.ok) break;
            const payload = await response.json();
            const container = Array.isArray(payload.data) ? null : payload.data;
            const results = Array.isArray(payload.data) ? payload.data : container?.results ?? payload.results ?? [];
            items.push(...results);
            next = container?.next ?? payload.next ?? null;
            pageCount += 1;
        } catch  {
            break;
        }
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
            path: "/wholesale",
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
        fetchAll(`${API_URL}/customers/products/?pagination=1&page_size=100`),
        fetchAll(`${API_URL}/stores/categories/?pagination=1&page_size=100`),
        fetchAll(`${API_URL}/customers/exclusive/?page_size=100`),
        fetchAll(`${API_URL}/stores/public/`)
    ]);
    const productRoutes = products.filter((item)=>item.id != null).map((item)=>({
            url: `${SITE_URL}${getProductUrl(item)}`,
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
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$sitemap$2d2d$route$2d$entry$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["GET"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$sitemap$2d2d$route$2d$entry$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/app/sitemap--route-entry.js [app-route] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$sitemap$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/sitemap.ts [app-route] (ecmascript)");
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__c9d48d58._.js.map