import * as Effect from "effect/Effect"
import * as Layer from "effect/Layer"
import * as Context from "effect/Context"
import * as Config from "effect/Config"
import * as Redacted from "effect/Redacted"
import * as Schema from "effect/Schema"
import * as Http from "effect/http"
import { TypedDocumentString } from "#/graphql/cms/graphql"

export class ContentfulRequestError extends Schema.TaggedError<ContentfulRequestError>()(
	"COntentful.RequestError",
	{ message: Schema.String },
) {}

export class ContentfulGraphqlError extends Schema.TaggedError<ContentfulGraphqlError>()(
	"Contentful.GraphqlError",
	{ message: Schema.String },
) {}

export class ContentfulDecodeError extends Schema.TaggedError<ContentfulDecodeError>()(
	"Contentful.DecodeError",
	{ message: Schema.String },
) {}

export type ContentfulError =
	| ContentfulRequestError
	| ContentfulGraphqlError
	| ContentfulDecodeError

const errorMessage = (cause: unknown) =>
	cause instanceof Error ? cause.message : String(cause)

const GraphQLEnvelope = Schema.Struct({
	data: Schema.optionalKey(Schema.Unknown),
	errors: Schema.optionalKey(
		Schema.Array(Schema.Struct({ message: Schema.String })),
	),
})

export interface Interface {
	readonly execute: <A, I, TResult, TVariables extends object>(
		query: TypedDocumentString<TResult, TVariables>,
		variables: TVariables,
		schema: Schema.Codec<A, I>,
	) => Effect.Effect<A, ContentfulError>
}

export class Service extends Context.Service<Service, Interface>()(
	"@app/ContentfulClient",
) {}

export const layer = Layer.effect(
	Service,
	Effect.gen(function* () {
		const httpClient = yield* Http.HttpClient.HttpClient
		const space = yield* Config.String("CONTENTFUL_SPACE_ID")
		const enviroment = yield* Config.String("CONTENTFUL_ENVIRONMENT").pipe(
			Config.withDefault("master"),
		)
		const token = yield* Config.Redacted("CONTENTFUL_DELIVERY_TOKEN")
		const locale = yield* Config.String("CONTENTFUL_LOCALE").pipe(
			Config.withDefault("en-US"),
		)

		const endpoint = `https://graphql.contentful.com/content/v1/spaces/${space}/environments/${enviroment}`

		const execute = <A, I, TResult, TVariables extends object>(
			query: TypedDocumentString<TResult, TVariables>,
			variables: TVariables,
			schema: Schema.Codec<A, I>,
		): Effect.Effect<A, ContentfulError> =>
			Effect.gen(function* () {
				const request = Http.HttpClientRequest.post(endpoint).pipe(
					Http.HttpClientRequest.bearerToken(Redacted.value(token)),
					Http.HttpClientRequest.acceptJson,
					Http.HttpClientRequest.bodyJsonUnsafe({
						query: String(query),
						variables: Object.assign({ locale }, variables),
					}),
				)

				const response = yield* httpClient.execute(request).pipe(
					Effect.mapError(
						(cause) =>
							new ContentfulRequestError({
								message: `Contentful request failed: ${errorMessage(cause)}`,
							}),
					),
				)

				if (response.status < 200 || response.status >= 300) {
					return yield* Effect.fail(
						new ContentfulRequestError({
							message: `Contentful request failed with status ${response.status}`,
						}),
					)
				}

				const envelope = yield* Http.HttpClientResponse.schemaBodyJson(
					GraphQLEnvelope,
				)(response).pipe(
					Effect.mapError(
						(cause) =>
							new ContentfulRequestError({
								message: `Failed to decode Contentful response: ${errorMessage(cause)}`,
							}),
					),
				)

				if (envelope.errors?.length) {
					return yield* Effect.fail(
						new ContentfulGraphqlError({
							message: envelope.errors.map((error) => error.message).join("; "),
						}),
					)
				}

				return yield* Schema.decodeUnknownEffect(schema)(envelope.data).pipe(
					Effect.mapError(
						(cause) => new ContentfulDecodeError({ message: cause.message }),
					),
				)
			})

		return Service.of({ execute })
	}),
)
