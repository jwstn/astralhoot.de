import * as Layer from "effect/Layer"
import * as ConfigProvider from "effect/ConfigProvider"
import * as ManagedRuntime from "effect/ManagedRuntime"
import { FetchHttpClient } from "effect/http"
import * as Page from "#/services/page"
import * as Contentful from "#/services/contentful"

const ConfigLayer = ConfigProvider.layerAdd(
	ConfigProvider.fromUnknown(import.meta.env),
)

export const AppLayer = Layer.mergeAll(
	Page.layer.pipe(Layer.provide(Contentful.layer)),
).pipe(Layer.provide(ConfigLayer), Layer.provide(FetchHttpClient.layer))

export const runtime = ManagedRuntime.make(AppLayer)
