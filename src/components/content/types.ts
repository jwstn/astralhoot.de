import * as Schema from "effect/Schema"

export const Content = Schema.Struct({
	__typename: Schema.Literal("Content"),
	sys: Schema.Struct({
		id: Schema.String,
	}),
	headline: Schema.optionalKey(Schema.NullOr(Schema.String)),
	subline: Schema.optionalKey(Schema.NullOr(Schema.String)),
	text: Schema.optionalKey(Schema.NullOr(Schema.String)),
	alignment: Schema.optionalKey(
		Schema.NullOr(Schema.Literals(["left", "center", "right"])),
	),
	headlineLevel: Schema.optionalKey(
		Schema.NullOr(Schema.Literals(["1", "2", "3", "4", "5", "6"])),
	),
	disableHyphens: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
})

export type Content = typeof Content.Type
