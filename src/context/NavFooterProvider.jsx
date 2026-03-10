"use client";
import React, { createContext, useMemo } from "react";

export const NavFooterContext = createContext(null);

export default function NavFooterProvider({ initialData = null, children }) {
	const ownerInfo = initialData?.owner_info ?? null;
	const categories = initialData?.categories ?? [];
	const exclusiveCategories = initialData?.exclusive_categories ?? [];

	const value = useMemo(
		() => ({ ownerInfo, categories, exclusiveCategories }),
		[ownerInfo, categories, exclusiveCategories]
	);

	return <NavFooterContext.Provider value={value}>{children}</NavFooterContext.Provider>;
}
