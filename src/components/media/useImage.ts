import type { MediaImageProps } from "./types"

const qualityMobile = 70
const qualityDesktop = 70

const contentfulImage = (
	url: string,
	width: number | null = null,
	height: number | null = null,
) => {
	const imageMaxWidth = 2000

	if (!url) return ""

	const separator = url.includes("?") ? "&" : "?"
	const params = [
		`w=${(width ?? imageMaxWidth).toString()}`,
		...(height !== null ? [`h=${height.toString()}`] : []),
	]

	return `${url}${separator}${params.join("&")}`
}

export const useImage = (props: MediaImageProps) => {
	const sizeMobile = () => Math.round(640 / (props.dividerMobile || 1))
	const sizeDesktop = () => Math.round(1900 / (props.dividerDesktop || 1))

	const mobileSrc = () => props.imageMobile?.url || props.imageDesktop?.url || ""
	const desktopSrc = () =>
		props.imageDesktop?.url || props.imageMobile?.url || ""

	const isMobileSvg = () => mobileSrc().endsWith(".svg")
	const isDesktopSvg = () => desktopSrc().endsWith(".svg")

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

	const mainImage = () => desktopSrc()

	const imageQuality = () => {
		if (props.imageDesktop?.url) return qualityDesktop
		return qualityMobile
	}

	const imageUrl = () => {
		if (!mainImage()) return ""
		return `${contentfulImage(mainImage(), sizeDesktop())}&q=${imageQuality()}${mainImage().endsWith(".svg") ? "" : "&fm=webp"}`
	}

	const imageAlt = () => {
		if (typeof props.alt === "string") {
			return props.alt
		}

		if (props.imageDesktop?.url && props.imageDesktop?.description) {
			return props.imageDesktop.description
		}

		if (props.imageMobile?.url && props.imageMobile?.description) {
			return props.imageMobile.description
		}

		return ""
	}

	return {
		mobileSrc,
		desktopSrc,
		mobileSrcset,
		desktopSrcset,
		imageUrl,
		imageAlt,
	}
}
