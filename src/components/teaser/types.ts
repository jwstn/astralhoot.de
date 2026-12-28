import * as Schema from "effect/Schema"
import { Content } from "#/components/content/types"
import { Media } from "#/components/media/types"

export const ContentStyle = Schema.optionalKey(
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
)
export type ContentStyle = typeof ContentStyle.Type

export const LinkStyle = Schema.optionalKey(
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
)
export type LinkStyle = typeof LinkStyle.Type

export const TeaserItem = Schema.Struct({
	__typename: Schema.Literal("TeaserItem"),
	sys: Schema.Struct({
		id: Schema.String,
	}),
	contentCollection: Schema.optionalKey(
		Schema.NullOr(
			Schema.Struct({
				items: Schema.Array(Schema.NullOr(Schema.Union([Media, Content]))),
			}),
		),
	),
	contentStyle: ContentStyle,
	link: Schema.optionalKey(Schema.NullOr(Schema.String)),
	linkStyle: LinkStyle,
	linkText: Schema.optionalKey(Schema.NullOr(Schema.String)),
})
export type TeaserItem = typeof TeaserItem.Type

export const TeaserItemSize = Schema.Literals([
	"mini",
	"small",
	"medium",
	"large",
])
export type TeaserItemSize = typeof TeaserItemSize.Type

export const TeaserItemGroupType = Schema.Literals(["slider", "grid"])
export type TeaserItemGroupType = typeof TeaserItemGroupType.Type

export const TeaserItemType = Schema.Literals(["full", "half"])
export type TeaserItemType = typeof TeaserItemType.Type

export const TeaserItemWidth = Schema.Literals(["single", "double"])
export type TeaserItemWidth = typeof TeaserItemWidth.Type

export const TeaserItemMediaAspectRatio = Schema.Literals([
	"1/1",
	"2/1",
	"3/4",
	"4/3",
	"5/4",
])
export type TeaserItemMediaAspectRatio = typeof TeaserItemMediaAspectRatio.Type

export const TeaserItemMediaFit = Schema.Literals(["cover", "contain"])
export type TeaserItemMediaFit = typeof TeaserItemMediaFit.Type

export const TeaserItemHeadlineLevel = Schema.NullOr(
	Schema.Literals(["1", "2", "3", "4", "5", "6"]),
)
export type TeaserItemHeadlineLevel = typeof TeaserItemHeadlineLevel.Type

export const TeaserItemContentAlignment = Schema.Literals([
	"left",
	"center",
	"right",
])
export type TeaserItemContentAlignment = typeof TeaserItemContentAlignment

export const TeaserItemAdditionalProps = Schema.Struct({
	mediaAspectRatio: Schema.optionalKey(TeaserItemMediaAspectRatio),
	mediaFit: Schema.optionalKey(TeaserItemMediaFit),
	groupType: Schema.optionalKey(TeaserItemGroupType),
	size: Schema.optionalKey(TeaserItemSize),
	scatter: Schema.optionalKey(Schema.Boolean),
	type: Schema.optionalKey(TeaserItemType),
	width: Schema.optionalKey(TeaserItemWidth),
	headlineLevel: Schema.optionalKey(TeaserItemHeadlineLevel),
	contentAlignment: Schema.optionalKey(TeaserItemContentAlignment),
})
export type TeaserItemAdditionalProps = typeof TeaserItemAdditionalProps.Type

export const TeaserItemProps = Schema.Struct({
	...TeaserItem.fields,
	...TeaserItemAdditionalProps.fields,
})
export type TeaserItemProps = TeaserItem & TeaserItemAdditionalProps

export const TeaserItemResolvedProps = Schema.Struct({
	...TeaserItemProps.fields,
	size: TeaserItemSize,
	type: TeaserItemType,
	width: TeaserItemWidth,
	groupType: TeaserItemGroupType,
	scatter: Schema.Boolean,
})
export type TeaserItemResolvedProps = typeof TeaserItemResolvedProps.Type

export const TeaserItemSizeProps = Schema.Struct({
	...TeaserItemResolvedProps.fields,
	contentEntry: Schema.optionalKey(Schema.NullOr(Content)),
	mediaEntries: Schema.NullOr(Schema.Array(Media)),
})
export type TeaserItemSizeProps = typeof TeaserItemSizeProps.Type

export const TeaserItemContentProps = Schema.Struct({
	headline: Schema.optionalKey(Schema.NullOr(Schema.String)),
	subline: Schema.optionalKey(Schema.NullOr(Schema.String)),
	text: Schema.optionalKey(Schema.NullOr(Schema.String)),
	headlineLevel: Schema.optionalKey(Schema.NullOr(TeaserItemHeadlineLevel)),
	headlineSize: Schema.optionalKey(
		Schema.NullOr(Schema.Literals(["extraSmall", "large", "extraLarge"])),
	),
	contentStyle: Schema.optionalKey(Schema.NullOr(ContentStyle)),
	contentAlignment: Schema.optionalKey(
		Schema.NullOr(TeaserItemContentAlignment),
	),
	isClickable: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
	overlay: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
})
export type TeaserItemContentProps = typeof TeaserItemContentProps.Type

export const TeaserItemMediaProps = Schema.Struct({
	images: Schema.NullOr(Schema.Array(Media)),
	mediaAspectRatio: Schema.optionalKey(
		Schema.NullOr(TeaserItemMediaAspectRatio),
	),
	mediaFit: Schema.optionalKey(Schema.NullOr(TeaserItemMediaFit)),
	size: Schema.optionalKey(Schema.NullOr(TeaserItemSize)),
	type: Schema.optionalKey(Schema.NullOr(TeaserItemType)),
	width: Schema.optionalKey(Schema.NullOr(TeaserItemWidth)),
	groupType: Schema.optionalKey(Schema.NullOr(TeaserItemGroupType)),
})
export type TeaserItemMediaProps = typeof TeaserItemMediaProps.Type

export const Teaser = Schema.Struct({
	__typename: Schema.Literal("Teaser"),
	sys: Schema.Struct({
		id: Schema.String,
	}),
	title: Schema.optionalKey(Schema.NullOr(Schema.String)),
	headline: Schema.optionalKey(Schema.NullOr(Schema.String)),
	subline: Schema.optionalKey(Schema.NullOr(Schema.String)),
	carousel: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
	size: Schema.optional(
		Schema.NullOr(Schema.Literals(["mini", "small", "medium", "large"])),
	),
	scatter: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
	contentStyle: Schema.optionalKey(Schema.NullOr(ContentStyle)),
	contentCollection: Schema.optionalKey(
		Schema.NullOr(
			Schema.Struct({
				items: Schema.Array(TeaserItem),
			}),
		),
	),
})
export type Teaser = typeof Teaser.Type
