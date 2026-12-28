import * as Schema from "effect/Schema"

export const CarouselDragFreeBreakpoint = Schema.Literals(["sm", "md"])
export type CarouselDragFreeBreakpoint = typeof CarouselDragFreeBreakpoint.Type

export const CarouselProps = Schema.Struct({
	loop: Schema.optionalKey(Schema.Boolean),
	dragFree: Schema.optionalKey(Schema.Boolean),
	dragFreeBreakpoint: Schema.optionalKey(CarouselDragFreeBreakpoint),
	prevNextButtons: Schema.optionalKey(Schema.Boolean),
	pagination: Schema.optionalKey(Schema.Boolean),
	mobileScrollbar: Schema.optionalKey(Schema.Boolean),
	scrollbar: Schema.optionalKey(Schema.Boolean),
	paginationClass: Schema.optionalKey(Schema.String),
})
export type CarouselProps = typeof CarouselProps.Type

export const CarouselButtonProps = Schema.Struct({
	type: Schema.Literals(["prev", "next"]),
	position: Schema.optionalKey(Schema.Literals(["inside", "border"])),
})
export type CarouselButtonProps = typeof CarouselButtonProps.Type

export const CarouselPaginationProps = Schema.Struct({
	mobileScrollbar: Schema.optionalKey(Schema.Boolean),
	scrollbar: Schema.optionalKey(Schema.Boolean),
})
export type CarouselPaginationProps = typeof CarouselPaginationProps.Type

export const CarouselScrollbarProps = Schema.Struct({
	mobileScrollbar: Schema.optionalKey(Schema.Boolean),
	scrollbar: Schema.optionalKey(Schema.Boolean),
})
export type CarouselScrollbarProps = typeof CarouselScrollbarProps.Type
