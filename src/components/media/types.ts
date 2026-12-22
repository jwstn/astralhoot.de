import * as Schema from "effect/Schema"

export const Asset = Schema.Struct({
	url: Schema.optionalKey(Schema.NullOr(Schema.String)),
	title: Schema.optionalKey(Schema.NullOr(Schema.String)),
	description: Schema.optionalKey(Schema.NullOr(Schema.String)),
	width: Schema.optionalKey(Schema.NullOr(Schema.Int)),
	height: Schema.optionalKey(Schema.NullOr(Schema.Int)),
})
export type Asset = typeof Asset.Type

export const Media = Schema.Struct({
	sys: Schema.Struct({
		id: Schema.optionalKey(Schema.NullOr(Schema.String)),
	}),
	title: Schema.optionalKey(Schema.NullOr(Schema.String)),
	imageMobile: Schema.optionalKey(Schema.NullOr(Asset)),
	imageDesktop: Schema.optionalKey(Schema.NullOr(Asset)),
})

export type Media = typeof Media.Type
