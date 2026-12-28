import * as Schema from "effect/Schema"
import { Media } from "#/components/media/types"

export const Hero = Schema.Struct({
	__typename: Schema.Literal("Hero"),
	sys: Schema.Struct({
		id: Schema.String,
	}),
	headline: Schema.optionalKey(Schema.NullOr(Schema.String)),
	textAlignment: Schema.optionalKey(Schema.NullOr(Schema.String)),
	content: Schema.optionalKey(Schema.NullOr(Media)),
})

export type Hero = typeof Hero.Type
