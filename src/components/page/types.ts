import * as Schema from "effect/Schema"
import { Hero } from "#/components/hero/types"
import { Teaser } from "#/components/teaser/types"
import { LeftRightImageText } from "#/components/leftRightImageText/types"

export const PageContentBlock = Schema.Union([Hero, Teaser, LeftRightImageText])
export type PageContentBlock = Schema.Schema.Type<typeof PageContentBlock>

export const Page = Schema.Struct({
	__typename: Schema.Literal("Page"),
	sys: Schema.Struct({
		id: Schema.String,
	}),
	title: Schema.optionalKey(Schema.NullOr(Schema.String)),
	identifier: Schema.optionalKey(Schema.NullOr(Schema.String)),
	contentCollection: Schema.optionalKey(
		Schema.NullOr(
			Schema.Struct({
				items: Schema.Array(Schema.NullOr(PageContentBlock)),
			}),
		),
	),
})
export type Page = typeof Page.Type

export const PageQueryResult = Schema.Struct({
	pageCollection: Schema.optionalKey(
		Schema.NullOr(
			Schema.Struct({
				items: Schema.Array(Page),
			}),
		),
	),
})
export type PageQueryResult = typeof PageQueryResult.Type
