import { cva } from "class-variance-authority"

export const carouselPrevNextButtonVariants = cva(
	"bg-primary text-primary-foreground border-primary absolute top-1/2 z-10 hidden size-10 -translate-y-1/2 items-center justify-center rounded-full border-2 transition duration-300 disabled:hidden sm:flex xl:size-15",
	{
		variants: {
			type: {
				prev: "left-0",
				next: "right-0",
			},
			position: {
				inside: "",
				border: "",
			},
		},
		compoundVariants: [
			{
				type: "next",
				position: "inside",
				class: "hover:translate-x-0.5",
			},
			{
				type: "next",
				position: "border",
				class: "translate-x-1/2 hover:translate-x-[calc(50%+0.125rem)]",
			},
			{
				type: "prev",
				position: "inside",
				class: "hover:-translate-x-0.5",
			},
			{
				type: "prev",
				position: "border",
				class: "-translate-x-1/2 hover:-translate-x-[calc(50%+0.125rem)]",
			},
		],
		defaultVariants: {
			type: "next",
			position: "border",
		},
	},
)

export const carouselDotVariants = cva(
	"relative m-2 size-2 cursor-pointer rounded-full transition-colors",
	{
		variants: {
			state: {
				active: "bg-primary",
				inactive: "bg-gray-200",
			},
		},
		defaultVariants: {
			state: "inactive",
		},
	},
)
