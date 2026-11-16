"use client";
import React, { createContext, useEffect, useMemo, useState } from "react";

export const NavFooterContext = createContext(null);

export default function NavFooterProvider({ initialData = null, children }) {
	const [ownerInfo, setOwnerInfo] = useState(initialData?.owner_info ?? null);
	const [categories, setCategories] = useState(initialData?.categories ?? []);
	const [exclusiveCategories, setExclusiveCategories] = useState(
		initialData?.exclusive_categories ?? []
	);

	useEffect(() => {
		setOwnerInfo(initialData?.owner_info ?? null);
		setCategories(initialData?.categories ?? []);
		setExclusiveCategories(initialData?.exclusive_categories ?? []);
	}, [initialData]);

	useEffect(() => {
		// Vercel/serverless responses can occasionally miss shared nav data during SSR.
		// Re-fetch missing pieces on the client so sidebar/header can still recover.
		if (categories.length > 0 && exclusiveCategories.length > 0) return;

		let isMounted = true;
		const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.NEXT_PUBLIC_API_URL || "https://api.hetdcl.com";
		const API_BASE = `${API_BASE_URL}/api/v1.0`;

		const loadFallbackData = async () => {
			try {
				const requests = [];

				if (categories.length === 0) {
					requests.push(
						fetch(`${API_BASE}/base/navbar-data/`, { cache: "no-store" })
							.then((res) => (res.ok ? res.json() : null))
							.then((json) => {
								if (!isMounted || !json) return;
								const payload = json?.data ?? json;
								const nextCategories = Array.isArray(payload?.categories)
									? payload.categories
									: [];
								if (nextCategories.length > 0) {
									setCategories(nextCategories);
								}
								if (payload?.owner_info) {
									setOwnerInfo(payload.owner_info);
								}
							})
					);
				}

				if (exclusiveCategories.length === 0) {
					requests.push(
						fetch(`${API_BASE}/customers/exclusive/categories/`, { cache: "no-store" })
							.then((res) => (res.ok ? res.json() : null))
							.then((json) => {
								if (!isMounted || !json) return;
								const nextExclusive = Array.isArray(json?.data)
									? json.data
									: Array.isArray(json)
										? json
										: [];
								if (nextExclusive.length > 0) {
									setExclusiveCategories(nextExclusive);
								}
							})
					);
				}

				await Promise.allSettled(requests);
			} catch {
				// Keep the existing UI if fallback fetches fail.
			}
		};

		loadFallbackData();

		return () => {
			isMounted = false;
		};
	}, [categories.length, exclusiveCategories.length]);

	const value = useMemo(
		() => ({ ownerInfo, categories, exclusiveCategories }),
		[ownerInfo, categories, exclusiveCategories]
	);

	return <NavFooterContext.Provider value={value}>{children}</NavFooterContext.Provider>;
}
