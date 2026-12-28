import * as Schema from "effect/Schema"

export const Asset = Schema.Struct({
	__typename: Schema.optionalKey(Schema.NullOr(Schema.Literal("Asset"))),
	sys: Schema.Struct({
		id: Schema.optionalKey(Schema.NullOr(Schema.String)),
	}),
	url: Schema.optionalKey(Schema.NullOr(Schema.String)),
	title: Schema.optionalKey(Schema.NullOr(Schema.String)),
	description: Schema.optionalKey(Schema.NullOr(Schema.String)),
	width: Schema.optionalKey(Schema.NullOr(Schema.Int)),
	height: Schema.optionalKey(Schema.NullOr(Schema.Int)),
})
export type Asset = typeof Asset.Type

export const Media = Schema.Struct({
	__typename: Schema.optionalKey(Schema.NullOr(Schema.Literal("Media"))),
	sys: Schema.Struct({
		id: Schema.optionalKey(Schema.NullOr(Schema.String)),
	}),
	title: Schema.optionalKey(Schema.NullOr(Schema.String)),
	imageMobile: Schema.optionalKey(Schema.NullOr(Asset)),
	imageDesktop: Schema.optionalKey(Schema.NullOr(Asset)),
})

export type Media = typeof Media.Type

export const MediaImageProps = Schema.Struct({
	...Media.fields,
	class: Schema.optionalKey(Schema.String),
	dividerMobile: Schema.optionalKey(Schema.Number),
	dividerDesktop: Schema.optionalKey(Schema.Number),
	lazyload: Schema.optionalKey(Schema.Literals(["lazy", "eager"])),
	coverImage: Schema.optionalKey(Schema.Boolean),
	alt: Schema.optionalKey(Schema.String),
	fetchpriority: Schema.optionalKey(Schema.Literals(["high", "low", "auto"])),
})
export type MediaImageProps = typeof MediaImageProps.Type
