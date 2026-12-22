import * as Schema from "effect/Schema"

export class PageUnavailable extends Schema.TaggedError<PageUnavailable>()(
	"Page.Unavailable",
	{
		message: Schema.String,
	},
) {}
