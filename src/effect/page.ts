import * as Context from "effect/Context"
import * as Effect from "effect/Effect"
import * as Layer from "effect/Layer"
import * as Schema from "effect/Schema"
import * as Config from "effect/Config"
import * as Redacted from "effect/Redacted"
import * as contentful from "contentful"

export class PageUnavailable extends Schema.TaggedError<PageUnavailable>()("Page.Unavailable", {
    message: Schema.String,
}) {}

const Page = Schema.Struct({
    id: Schema.String,
    title: Schema.String,
    content: Schema.Array(
        Schema.Struct({
            fields: Schema.Struct({
                backgroundImage: Schema.Struct({
                    sys: Schema.Struct({
                        id: Schema.String,
                    }),
                    fields: Schema.Unknown,
                }),
            }),
        }),
    ),
})
export interface Page extends Schema.Schema.Type<typeof Page> {}

export interface Interface {
    readonly list: () => Effect.Effect<ReadonlyArray<Page>, PageUnavailable>
}

export class Service extends Context.Service<Service, Interface>()("@app/Page") {}

export const layer = Layer.effect(
    Service,
    Effect.gen(function* () {
        const space = yield* Config.String("CONTENTFUL_SPACE_ID")
        const token = yield* Config.Redacted("CONTENTFUL_DELIVERY_TOKEN")
        const client = contentful.createClient({
            space,
            accessToken: Redacted.value(token),
            host: "cdn.contentful.com",
        })

        const list = Effect.fn("Page.list")(function* () {
            const entries = yield* Effect.tryPromise({
                try: () => client.getEntries({ content_type: "page" }),
                catch: (error) => new PageUnavailable({ message: String(error) }),
            })
            return yield* Schema.decodeUnknownEffect(Schema.Array(Page))(
                entries.items.map((item) => ({
                    id: item.sys.id,
                    ...item.fields,
                })),
            ).pipe(Effect.mapError((error) => new PageUnavailable({ message: error.message })))
        })

        return Service.of({ list })
    }),
)
