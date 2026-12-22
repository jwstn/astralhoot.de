import type { AstroComponentFactory } from "astro/runtime/server/index.js"
import type { PageContentBlock } from "#/components/content/page/types"
import Hero from "#/components/content/hero/Hero.astro"

export type ComponentMap = Readonly<
	Partial<Record<string, AstroComponentFactory>>
>

export const pageComponentMap = {
	Hero,
} satisfies Partial<
	Record<PageContentBlock["__typename"], AstroComponentFactory>
>
