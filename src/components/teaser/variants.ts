import { cva } from "class-variance-authority"

export const teaserCardItemSliderVariants = cva(
	"relative block overflow-hidden last:mr-5 sm:last:mr-0 sm:pb-4",
	{
		variants: {
			width: {
				single: "",
				double: "",
			},
			scatter: {
				true: "",
				false: "",
			},
			size: {
				mini: "mr-2.5 md:mr-3.25",
				small:
					"mr-10 w-[calc(36%+0.125rem)]! sm:mr-6.5 sm:w-[calc((100%-1.625rem*3)/4)]! lg:mr-10 lg:w-[calc((100%-2.5rem*3)/4)]!",
				medium: "mr-5 w-[calc(72%+0.125rem)]! sm:mr-6.5 lg:mr-7.5",
				large: "mb-3.75 mr-5 sm:mr-7.5 md:mr-13.75 lg:mr-15",
			},
		},
		compoundVariants: [
			{
				width: "single",
				size: "mini",
				class:
					"w-[calc((100%-(10px*3+40px))/4)]! sm:w-[calc((100%-(10px*3))/4)]! md:w-[calc((100%-(14px*5))/6)]! lg:w-[calc((100%-(14px*7))/8)]!",
			},
			{
				width: "double",
				size: "mini",
				class:
					"w-[calc((100%-(10px+40px))/4*2)]! sm:w-[calc((100%-10px)/4*2)]! md:w-[calc((100%-(14px*2))/6*2)]! lg:w-[calc((100%-(14px*3))/8*2)]!",
			},
			{
				width: "single",
				size: "medium",
				class: "sm:w-[calc((100%-50px)/3)]! lg:w-[calc((100%-60px)/3)]!",
			},
			{
				width: "double",
				size: "medium",
				class: "sm:w-[calc((100%-25px)/3*2)]! lg:w-[calc((100%-60px)/3*2)]!",
			},
			{
				size: "medium",
				scatter: true,
				class:
					"md:mt-5 lg:mt-[30px] md:[&:nth-child(3n+2)]:mt-0 md:[&:nth-child(3n+3)]:mt-10 lg:[&:nth-child(3n+3)]:mt-[60px]",
			},
			{
				size: "large",
				width: "single",
				class:
					"w-[calc(80%-0.125rem)]! sm:w-[calc((100%-30px)/2)]! lg:w-[calc((100%-60px)/2)]!",
			},
			{
				size: "large",
				width: "double",
				class: "w-[calc(80%-0.125rem)]! sm:w-full!",
			},
			{
				scatter: true,
				size: "large",
				width: "single",
				class: "md:mt-[60px] md:[&:nth-child(2n)]:mt-0 lg:mt-[80px]",
			},
		],
	},
)

export const teaserCardItemVariants = cva(
	"relative translate-y-0 transition-transform duration-300 ease-out hover:md:translate-y-2.5",
	{
		variants: {
			groupType: {
				slider: "inline-block py-0 sm:block sm:p-0",
				grid: "",
			},
			type: {
				full: "",
				half: "",
			},
			size: {
				mini: "w-full shrink-0 will-change-transform",
				small: "w-full shrink-0",
				medium: "",
				large: "shrink-0 sm:w-full",
			},
			width: {
				single: "",
				double: "",
			},
			scatter: {
				true: "",
				false: "",
			},
		},
		compoundVariants: [
			// mini
			{
				groupType: "grid",
				size: "mini",
				class: "w-[80%]",
			},
			{
				groupType: "grid",
				type: "half",
				size: "mini",
				class: "mb-2.5",
			},
			{
				groupType: "grid",
				width: "double",
				size: "mini",
				class: "col-end-[span_2] w-[93%] sm:w-full",
			},

			// small
			{
				groupType: "slider",
				size: "small",
				class: "mb-6 sm:mb-5",
			},

			// medium
			{
				groupType: "slider",
				size: "medium",
				class: "mb-6 w-full sm:mb-5",
			},
			{
				groupType: "grid",
				size: "medium",
				class: "mb-12.5 w-4/5 sm:mb-0 sm:w-full",
			},
			{
				groupType: "grid",
				width: "double",
				size: "medium",
				class: "col-end-[span_2]",
			},
			{
				groupType: "grid",
				size: "medium",
				scatter: true,
				class:
					"md:mt-5 lg:mt-7.5 md:[&:nth-child(3n+2)]:mt-0 md:[&:nth-child(3n+3)]:mt-10 lg:[&:nth-child(3n+3)]:mt-15",
			},

			// large
			{
				groupType: "grid",
				size: "large",
				class: "w-[80%]",
			},
			{
				groupType: "grid",
				width: "double",
				size: "large",
				class: "col-end-[span_2] w-[93%]",
			},
			{
				groupType: "slider",
				size: "large",
				class: "w-full sm:w-auto",
			},
			{
				groupType: "slider",
				size: "large",
				width: "single",
				class: "inline-block overflow-hidden sm:my-0",
			},
			{
				groupType: "slider",
				size: "large",
				width: "double",
				class: "inline-block w-full overflow-hidden",
			},
		],
	},
)

export const teaserCardItemMediaVariants = cva(
	"h-full w-full translate-y-0 overflow-hidden duration-300 ease-out sm:block",
	{
		variants: {
			size: {
				mini: "",
				small: "mb-2.5",
				medium: "",
				large: "",
			},
			type: {
				full: "",
				half: "",
			},
			width: {
				single: "",
				double: "",
			},
			groupType: {
				grid: "",
				slider: "",
			},
		},
		compoundVariants: [
			{
				size: "mini",
				type: "half",
				width: "double",
				class:
					"aspect-auto h-[calc((100vw-10px*3-40px)/4*1/1)]! sm:h-[calc((100vw-10px*3-80px)/4*1/1)]! md:h-[calc((100vw-14px*5-100px)/6*1/1)]! lg:h-[calc((100vw-14px*7-120px)/8*1/1)]! xl:h-[calc((100vw-14px*7-200px)/8*1/1)]! 2xl:h-[calc((1400px-14px*7-200px)/8*1/1)]!",
			},
			{
				size: "mini",
				type: "full",
				width: "double",
				class:
					"aspect-auto h-[calc((100vw-10px*3-40px)/4*4/3)]! sm:h-[calc((100vw-10px*3-80px)/4*4/3)]! md:h-[calc((100vw-14px*5-100px)/6*4/3)]! lg:h-[calc((100vw-14px*7-120px)/8*4/3)]! xl:h-[calc((100vw-14px*7-200px)/8*4/3)]! 2xl:h-[calc((1400px-14px*7-200px)/8*4/3)]!",
			},
			{
				size: "mini",
				type: "half",
				width: "single",
				class: "aspect-square",
			},
			{
				size: "mini",
				type: "full",
				width: "single",
				class: "aspect-[3/4]",
			},
			{
				size: "mini",
				type: "half",
				class: "mb-2.5",
			},
			// medium
			{
				size: "medium",
				type: "half",
				width: "double",
				class:
					"aspect-square sm:aspect-auto sm:h-[calc((100vw-25px*2-80px)/3*1.16667)]! md:h-[calc((100vw-25px*2-100px)/3*1.16667)]! lg:h-[calc((100vw-55px*2-120px)/3*1.16667)]! xl:h-[calc((100vw-55px*2-200px)/3*1.16667)]! 2xl:h-[calc((1400px-55px*2-200px)/3*1.16667)]!",
			},
			{
				size: "medium",
				type: "full",
				width: "double",
				class:
					"aspect-[2/3] sm:aspect-auto sm:h-[calc((100vw-25px*2-80px)/3*3/2)]! md:h-[calc((100vw-25px*2-100px)/3*3/2)]! lg:h-[calc((100vw-55px*2-120px)/3*3/2)]! xl:h-[calc((100vw-55px*2-200px)/3*3/2)]! 2xl:h-[calc((1400px-55px*2-200px)/3*3/2)]!",
			},
			{
				size: "medium",
				type: "half",
				width: "single",
				class: "aspect-square mb-5",
			},
			{
				size: ["medium", "small"],
				type: "half",
				class: "mb-6.5 sm:mb-7.5",
			},
			{
				size: "medium",
				type: "full",
				width: "single",
				class: "aspect-[2/3]",
			},
			{
				size: "large",
				type: "full",
				width: "single",
				class: "aspect-[4/7] sm:aspect-[2/3]",
			},
			{
				size: "large",
				type: "full",
				width: "double",
				class:
					"aspect-[4/7] sm:aspect-auto sm:h-[calc((100vw-55px-80px-60px)/2*3/2)]! md:h-[calc((100vw-55px-100px-150px)/2*3/2)]! lg:h-[calc((100vw-70px-120px-230px)/2*3/2)]! xl:h-[calc((100vw-70px-200px-230px)/2*3/2)]! 2xl:h-[calc((1400px-70px-200px-220px)/2*3/2)]!",
			},
			{
				size: "large",
				type: "half",
				class: "mb-6 md:mb-7.5",
			},
			{
				size: "large",
				type: "half",
				width: "double",
				class:
					"aspect-[1/1] sm:aspect-auto sm:h-[calc((100vw-55px-80px-60px)/2*1/1)]! md:h-[calc((100vw-55px-100px-150px)/2*1/1)]! lg:h-[calc((100vw-70px-120px-230px)/2*1/1)]! xl:h-[calc((100vw-70px-200px-230px)/2*1/1)]! 2xl:h-[calc((1400px-70px-200px-220px)/2*1/1)]!",
			},
			{
				size: "large",
				type: "half",
				width: "single",
				class: "aspect-[1/1]",
			},
		],
	},
)

const teaserCardItemOverlayClass =
	"absolute top-0 bottom-0 left-0 mb-0 flex flex-col justify-end px-[15px] pt-[15px] pb-[25px] text-white lg:px-[25px] lg:pt-[25px] lg:pb-[35px]"

export const teaserCardItemContentVariants = cva(
	"order-10 m-0 flex w-full flex-wrap hyphens-auto md:order-0",
	{
		variants: {
			size: {
				mini: "",
				small: "justify-center",
				medium: "",
				large: "",
			},
			type: {
				full: "",
				half: "",
			},
			groupType: {
				grid: "",
				slider: "",
			},
		},
		compoundVariants: [
			// mini
			{
				size: "mini",
				type: "full",
				class: "absolute top-auto bottom-0 mb-2.5",
			},
			// small
			{
				size: "small",
				groupType: "grid",
				class: "mb-12.5 px-0 sm:mb-0 lg:px-2.5",
			},
			{
				size: "small",
				type: "half",
				groupType: "slider",
				class: "px-0 lg:px-2.5",
			},
			{
				size: "small",
				type: "full",
				groupType: "slider",
				class: teaserCardItemOverlayClass,
			},
			// medium / large
			{
				size: ["medium", "large"],
				type: "half",
				class: "px-[15px] lg:px-[25px]",
			},
			{
				size: ["medium", "large"],
				type: "full",
				class: teaserCardItemOverlayClass,
			},
		],
	},
)

export const teaserCardGroupGridVariants = cva("w-full", {
	variants: {
		size: {
			mini:
				"grid grid-cols-[repeat(auto-fill,minmax(calc(100%/4-10px),1fr))] gap-[10px] md:grid-cols-[repeat(auto-fill,minmax(calc(100%/6-14px),1fr))] md:gap-[14px] lg:grid-cols-[repeat(auto-fill,minmax(calc(100%/8-14px),1fr))] lg:gap-[14px]",
			small:
				"grid grid-cols-[repeat(auto-fill,minmax(calc(100%/2-10px),1fr))] gap-[10px] sm:grid-cols-[repeat(auto-fill,minmax(calc(100%/4-25px),1fr))] sm:gap-[25px] lg:grid-cols-[repeat(auto-fill,minmax(calc(100%/4-60px),1fr))] lg:gap-x-10 lg:gap-y-12.5",
			medium:
				"flex flex-wrap justify-center gap-[15px] sm:grid sm:grid-cols-[repeat(auto-fill,minmax(calc(33.33%-15px),1fr))] lg:grid-cols-[repeat(auto-fill,minmax(calc(33.33%-55px),1fr))] lg:gap-[55px]",
			large:
				"flex flex-wrap justify-center gap-[55px] sm:grid sm:grid-cols-[repeat(auto-fill,minmax(calc(50%-55px),1fr))] sm:px-[30px] md:px-[70px] xl:px-[110px] lg:gap-[70px]",
		},
	},
})

export const teaserContentStyleVariants = cva("", {
	variants: {
		contentStyle: {
			foreground: "text-foreground",
			primary: "text-primary",
			secondary: "text-secondary",
			muted: "text-muted",
			accent: "text-accent",
			destructive: "text-destructive",
			white: "text-white",
			black: "text-black",
			"brand color": "text-primary",
			"custom color": "text-[var(--custom-text-color)]",
		},
	},
})

export const teaserLinkButtonVariants = cva(
	"font-sans inline-flex min-h-9 touch-manipulation items-center justify-center gap-2 rounded-full border-2 px-5 text-[0.75rem] leading-none font-medium select-none lg:min-h-[2.625rem] lg:text-[0.8125rem]",
	{
		variants: {
			variant: {
				default: "bg-primary text-primary-foreground border-primary",
				outline: "text-primary border-primary bg-transparent",
				secondary: "bg-secondary text-secondary-foreground border-secondary",
				ghost: "text-primary border-transparent bg-transparent",
				destructive: "bg-destructive border-destructive text-white",
				link:
					"text-primary border-transparent bg-transparent underline-offset-4 hover:underline",
			},
		},
		defaultVariants: {
			variant: "outline",
		},
	},
)
