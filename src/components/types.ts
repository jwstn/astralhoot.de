import * as Schema from "effect/Schema"

export const ContentStyle = Schema.Literals([
	"foreground",
	"primary",
	"secondary",
	"muted",
	"accent",
	"destructive",
])
export type ContentStyle = typeof ContentStyle.Type

export const LinkStyle = Schema.Literals([
	"default",
	"outline",
	"secondary",
	"ghost",
	"destructive",
	"link",
])
export type LinkStyle = typeof LinkStyle.Type

export const ImageAspectRatio = Schema.Literals([
	"1/1",
	"3/4",
	"4/3",
	"4/5",
	"5/4",
	"16/9",
	"9/16",
	"21/9",
])
export type ImageAspectRatio = typeof ImageAspectRatio.Type
