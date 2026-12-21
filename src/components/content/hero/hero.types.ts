import * as Schema from "effect/Schema"

const Hero = Schema.Struct({
    headline: Schema.String,
    backgroundImage: Schema.String,
})
