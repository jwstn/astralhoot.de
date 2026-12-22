import type { CodegenConfig } from "@graphql-codegen/cli"

const config: CodegenConfig = {
	schema: ".graphql/schema.graphql",
	documents: ["./src/**/*.{ts,tsx}"],
	generates: {
		"./src/graphql/cms/": {
			preset: "client",
			config: {
				documentMode: "string",
				useTypeImports: true,
			},
			presetConfig: {
				fragmentMasking: false,
			},
		},
	},
}

export default config
