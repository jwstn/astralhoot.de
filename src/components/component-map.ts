import type { AstroComponentFactory } from "astro/runtime/server/index.js"
import type { PageContentBlock } from "#/components/page/types"
import type { LeftRightImageTextContentBlock } from "#/components//leftRightImageText/types"
import Hero from "#/components/hero/Hero.astro"
import Teaser from "#/components/teaser/Teaser.astro"
import LeftRightImageText from "#/components/leftRightImageText/LeftRightImageText.astro"
import Media from "#/components/media/MediaImage.astro"
import Content from "#/components/content/Content.astro"

export type ComponentMap = Readonly<
	Partial<Record<string, AstroComponentFactory>>
>

export const pageComponentMap = {
	Hero,
	Teaser,
	LeftRightImageText,
} satisfies Partial<
	Record<PageContentBlock["__typename"], AstroComponentFactory>
>

export const leftRightImageTextComponentMap = {
	Media,
	Content,
} satisfies Partial<
	Record<LeftRightImageTextContentBlock["__typename"], AstroComponentFactory>
>
