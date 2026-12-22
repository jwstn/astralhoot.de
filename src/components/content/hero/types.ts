import * as Schema from "effect/Schema"

export const HeroImage = Schema.Struct({
	url: Schema.optionalKey(Schema.NullOr(Schema.String)),
	title: Schema.optionalKey(Schema.NullOr(Schema.String)),
	description: Schema.optionalKey(Schema.NullOr(Schema.String)),
	width: Schema.optionalKey(Schema.NullOr(Schema.Int)),
	height: Schema.optionalKey(Schema.NullOr(Schema.Int)),
})

export const Hero = Schema.Struct({
	__typename: Schema.Literal("Hero"),
	sys: Schema.Struct({
		id: Schema.String,
	}),
	headline: Schema.optionalKey(Schema.NullOr(Schema.String)),
	backgroundImage: Schema.optionalKey(Schema.NullOr(HeroImage)),
})

export type Hero = typeof Hero.Type
export type HeroImage = typeof HeroImage.Type
