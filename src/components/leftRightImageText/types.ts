import * as Schema from "effect/Schema"
import { Media } from "#/components/media/types"
import { Content } from "#/components/content/types"
import { ImageAspectRatio, LinkStyle } from "#/components/types"

export const LeftRightImageTextContentBlock = Schema.Union([Media, Content])
export type LeftRightImageTextContentBlock = Schema.Schema.Type<
	typeof LeftRightImageTextContentBlock
>

export const LeftRightImageText = Schema.Struct({
	__typename: Schema.Literal("LeftRightImageText"),
	textAlignment: Schema.optionalKey(
		Schema.NullOr(Schema.Literals(["start", "center", "end"])),
	),
	aspectRatio: Schema.optionalKey(Schema.NullOr(ImageAspectRatio)),
	link: Schema.optionalKey(Schema.NullOr(Schema.String)),
	linkText: Schema.optionalKey(Schema.NullOr(Schema.String)),
	linkStyle: Schema.optionalKey(Schema.NullOr(LinkStyle)),
	contentCollection: Schema.optionalKey(
		Schema.NullOr(
			Schema.Struct({
				items: Schema.Array(Schema.Union([Media, Content])),
			}),
		),
	),
})
export type LeftRightImageText = typeof LeftRightImageText.Type
