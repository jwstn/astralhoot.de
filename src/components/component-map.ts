import type { AstroComponentFactory } from "astro/runtime/server/index.js"
import type { PageContentBlock } from "#/components/page/types"
import Hero from "#/components/hero/Hero.astro"
import Teaser from "#/components/teaser/Teaser.astro"

export type ComponentMap = Readonly<
	Partial<Record<string, AstroComponentFactory>>
>

export const pageComponentMap = {
	Hero,
	Teaser,
} satisfies Partial<
	Record<PageContentBlock["__typename"], AstroComponentFactory>
>
