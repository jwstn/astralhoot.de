import {
    buildClientSchema,
    getIntrospectionQuery,
    printSchema,
    type IntrospectionQuery,
} from "graphql"
import { mkdir, readFile, writeFile } from "node:fs/promises"
import { Cause, Config, ConfigProvider, Console, Effect, Exit, Redacted, Schema } from "effect"
import { FetchHttpClient, HttpClient, HttpClientRequest, HttpClientResponse } from "effect/http"

class ContentfulSchemaError extends Schema.TaggedError<ContentfulSchemaError>()(
    "ContentfulSchemaError",
    {
        message: Schema.String,
    },
) {}

const errorMessage = (cause: unknown) => (cause instanceof Error ? cause.message : String(cause))

const GraphQLResponse = Schema.Struct({
    data: Schema.optionalKey(Schema.Unknown),
    errors: Schema.optionalKey(
        Schema.Array(
            Schema.Struct({
                message: Schema.String,
            }),
        ),
    ),
})

const IntrospectionData = Schema.declare<IntrospectionQuery>(
    (input): input is IntrospectionQuery =>
        typeof input === "object" &&
        input !== null &&
        "__schema" in input &&
        typeof input.__schema === "object" &&
        input.__schema !== null,
)

const readFileOrEmpty = (path: string) =>
    Effect.tryPromise(() => readFile(path, "utf8")).pipe(Effect.orElseSucceed(() => ""))

const fetchIntrospection = Effect.fn("Contentful.fetchIntrospection")(function* () {
    const space = yield* Config.String("CONTENTFUL_SPACE_ID")
    const environment = yield* Config.String("CONTENTFUL_ENVIRONMENT").pipe(
        Config.withDefault("master"),
    )
    const token = yield* Config.Redacted("CONTENTFUL_PREVIEW_TOKEN")
    const endpoint = `https://graphql.contentful.com/content/v1/spaces/${space}/environments/${environment}`

    const client = yield* HttpClient.HttpClient
    const request = HttpClientRequest.post(endpoint).pipe(
        HttpClientRequest.bearerToken(Redacted.value(token)),
        HttpClientRequest.acceptJson,
        HttpClientRequest.bodyJsonUnsafe({ query: getIntrospectionQuery() }),
    )
    const response = yield* client.execute(request).pipe(
        Effect.mapError(
            (cause) =>
                new ContentfulSchemaError({
                    message: `Contentful request failed: ${errorMessage(cause)}`,
                }),
        ),
    )
    const json = yield* HttpClientResponse.schemaBodyJson(GraphQLResponse)(response).pipe(
        Effect.mapError(
            (cause) =>
                new ContentfulSchemaError({
                    message: `Failed to decode Contentful response: ${errorMessage(cause)}`,
                }),
        ),
    )

    if (json.errors?.length) {
        return yield* new ContentfulSchemaError({
            message: json.errors.map((error) => error.message).join("; "),
        })
    }

    if (response.status < 200 || response.status >= 300) {
        return yield* new ContentfulSchemaError({
            message: `Contentful request failed with status ${response.status}`,
        })
    }

    return yield* Schema.decodeUnknownEffect(IntrospectionData)(json.data).pipe(
        Effect.mapError(
            (cause) =>
                new ContentfulSchemaError({
                    message: `Invalid introspection response: ${errorMessage(cause)}`,
                }),
        ),
    )
})

const program = Effect.gen(function* () {
    const introspection = yield* fetchIntrospection()
    const sdl = yield* Effect.try({
        try: () => printSchema(buildClientSchema(introspection)),
        catch: (cause) =>
            new ContentfulSchemaError({
                message: `Failed to build GraphQL schema: ${errorMessage(cause)}`,
            }),
    })
    const jsonText = JSON.stringify(introspection, null, 2) ?? ""
    const check = process.argv.includes("--check")

    if (check) {
        const [currentSdl, currentJson] = yield* Effect.all(
            [readFileOrEmpty(".graphql/schema.graphql"), readFileOrEmpty(".graphql/schema.json")],
            { concurrency: "unbounded" },
        )
        if (currentSdl !== sdl || currentJson !== jsonText) {
            yield* Console.error(
                "GraphQL schema changed. Run pnpm contentful:schema and commit the result.",
            )
            return false
        }
        return true
    }

    yield* Effect.tryPromise({
        try: () => mkdir(".graphql", { recursive: true }),
        catch: (cause) =>
            new ContentfulSchemaError({
                message: `Failed to create .graphql directory: ${errorMessage(cause)}`,
            }),
    })
    yield* Effect.tryPromise({
        try: () => writeFile(".graphql/schema.graphql", sdl),
        catch: (cause) =>
            new ContentfulSchemaError({
                message: `Failed to write .graphql/schema.graphql: ${errorMessage(cause)}`,
            }),
    })
    yield* Effect.tryPromise({
        try: () => writeFile(".graphql/schema.json", jsonText),
        catch: (cause) =>
            new ContentfulSchemaError({
                message: `Failed to write .graphql/schema.json: ${errorMessage(cause)}`,
            }),
    })
    return true
})

const dotEnvContents = await readFile(".env", "utf8").catch(() => "")
const ConfigLayer = ConfigProvider.layerAdd(ConfigProvider.fromDotEnvContents(dotEnvContents))

const exit = await Effect.runPromiseExit(
    program.pipe(Effect.provide([ConfigLayer, FetchHttpClient.layer])),
)

if (Exit.isFailure(exit)) {
    console.error(Cause.pretty(exit.cause))
    process.exitCode = 1
} else if (!exit.value) {
    process.exitCode = 1
}
