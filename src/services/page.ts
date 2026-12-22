import * as Context from "effect/Context"
import * as Effect from "effect/Effect"
import * as Layer from "effect/Layer"
import * as Contentful from "#/services/contentful"
import { PageUnavailable } from "#/services/error"
import { pageQuery } from "#/components/content/page/query"
import { PageQueryResult, type Page } from "#/components/content/page/types"

export interface Interface {
	readonly run: (
		identifier: string,
	) => Effect.Effect<Page, PageUnavailable | Contentful.ContentfulError>
}

export class Service extends Context.Service<Service, Interface>()(
	"@app/Page",
) {}

export const layer = Layer.effect(
	Service,
	Effect.gen(function* () {
		const client = yield* Contentful.Service

		const run = Effect.fn("Page.run")(function* (identifier: string) {
			const response = yield* client.execute(
				pageQuery,
				{ identifier },
				PageQueryResult,
			)

			const page = response.pageCollection?.items[0]
			if (!page) {
				return yield* Effect.fail(
					new PageUnavailable({ message: `Page "${identifier}" not found` }),
				)
			}

			return page
		})

		return Service.of({ run })
	}),
)
