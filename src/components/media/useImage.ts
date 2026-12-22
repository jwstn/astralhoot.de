import type { Media } from "./types"

const qualityMobile = 70
const qualityDesktop = 70

const contentfulImage = (
	obj: any,
	width: number | null = null,
	height: number | null = null,
) => {
	const imageMaxWidth = 2000

	if (obj === null) return ""

	const url =
		obj.fields?.file?.url !== undefined ? obj.fields.file.url : obj.toString()

	const params = []

	width !== null
		? params.push(`w=${width.toString()}`)
		: params.push(`w=${imageMaxWidth.toString()}`)

	height !== null ? params.push(`h=${height.toString()}`) : null

	return `${url}?${params.join("&")}`
}

export const useImage = (
	media: Media,
	/**
	 * Divider for the desktop viewport.
	 */
	dividerMobile?: number,
	/**
	 * Divider for the desktop viewport.
	 */
	dividerDesktop?: number,
) => {
	let imageLoaded = false

	const sizeMobile = () => Math.round(640 / (dividerMobile || 1))
	const sizeDesktop = () => Math.round(1900 / (dividerDesktop || 1))

	const mobileSrc = () => media.imageMobile?.url || media.imageDesktop?.url

	const desktopSrc = () => media.imageDesktop?.url || media.imageMobile?.url

	const isMobileSvg = () => mobileSrc()?.endsWith(".svg")
	const isDesktopSvg = () => desktopSrc()?.endsWith(".svg")

	const mobileFormat = () => (isMobileSvg() ? "" : "&fm=webp")
	const desktopFormat = () => (isDesktopSvg() ? "" : "&fm=webp")

	const mobileSrcset = () => {
		if (!mobileSrc()) return ""
		return `${contentfulImage(mobileSrc(), sizeMobile())}${mobileFormat()}&q=${qualityMobile} 1x, ${contentfulImage(mobileSrc(), sizeMobile() * 2)}${mobileFormat()}&q=${qualityMobile} 2x`
	}

	const desktopSrcset = () => {
		if (!desktopSrc()) return ""
		return `${contentfulImage(desktopSrc(), sizeDesktop())}${desktopFormat()}&q=${qualityDesktop} 1x, ${contentfulImage(desktopSrc(), sizeDesktop() * 2)}${desktopFormat()}&q=${qualityDesktop} 2x`
	}

	const mainImage = () => media.imageDesktop?.url || media.imageMobile?.url

	const imageQuality = () => {
		if (media.imageDesktop?.url) return qualityDesktop
		return qualityMobile
	}

	const imageUrl = () => {
		if (!mainImage()) return ""
		return `${contentfulImage(mainImage(), sizeDesktop())}&q=${imageQuality()}${mainImage()?.endsWith(".svg") ? "" : "&fm=webp"}`
	}

	const imageAlt = () => {
		if (typeof media.title === "string") {
			return media.title
		}

		if (media.imageDesktop?.url && media.imageDesktop?.description) {
			return media.imageDesktop.description
		}

		if (media.imageMobile?.url && media.imageMobile?.description) {
			return media.imageMobile.description
		}

		return ""
	}

	return {
		imageLoaded,
		mobileSrc,
		desktopSrc,
		mobileSrcset,
		desktopSrcset,
		imageUrl,
		imageAlt,
	}
}
