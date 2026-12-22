import * as Schema from "effect/Schema"
import { Content } from "#/components/content/types"

export const TeaserItem = Schema.Struct({
	__typename: Schema.Literal("TeaserItem"),
	sys: Schema.Struct({
		id: Schema.String,
	}),
	content: Schema.optionalKey(
		Schema.NullOr(Schema.Struct({ ...Content.fields })),
	),
	contentStyle: Schema.optionalKey(
		Schema.NullOr(
			Schema.Literals([
				"foreground",
				"primary",
				"secondary",
				"muted",
				"accent",
				"destructive",
			]),
		),
	),
	link: Schema.optionalKey(Schema.NullOr(Schema.String)),
	linkStyle: Schema.optionalKey(
		Schema.NullOr(
			Schema.Literals([
				"default",
				"outline",
				"secondary",
				"ghost",
				"destructive",
				"link",
			]),
		),
	),
	linkText: Schema.optionalKey(Schema.NullOr(Schema.String)),
})
export type TeaserItem = typeof TeaserItem.Type

export const Teaser = Schema.Struct({
	__typename: Schema.Literal("Teaser"),
	sys: Schema.Struct({
		id: Schema.String,
	}),
	title: Schema.optionalKey(Schema.NullOr(Schema.String)),
	carousel: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
	contentCollection: Schema.optionalKey(
		Schema.NullOr(
			Schema.Struct({
				items: Schema.Array(TeaserItem),
			}),
		),
	),
})
export type Teaser = typeof Teaser.Type
