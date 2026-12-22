import * as Schema from "effect/Schema"

export const Content = Schema.Struct({
	sys: Schema.Struct({
		id: Schema.String,
	}),
	headline: Schema.optionalKey(Schema.NullOr(Schema.String)),
	subline: Schema.optionalKey(Schema.NullOr(Schema.String)),
	text: Schema.optionalKey(Schema.NullOr(Schema.String)),
})
export type Content = typeof Content.Type
