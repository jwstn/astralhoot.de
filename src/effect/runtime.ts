import * as Layer from "effect/Layer"
import * as ConfigProvider from "effect/ConfigProvider"
import * as ManagedRuntime from "effect/ManagedRuntime"
import * as Page from "#/effect/page"

const ConfigLayer = ConfigProvider.layerAdd(ConfigProvider.fromUnknown(import.meta.env))

export const AppLayer = Layer.mergeAll(Page.layer).pipe(Layer.provide(ConfigLayer))

export const runtime = ManagedRuntime.make(AppLayer)
