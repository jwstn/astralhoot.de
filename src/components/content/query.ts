import { graphql } from "#/graphql/cms"

export const contentFragment = graphql(/* GraphQL */ `
	fragment Content on Content {
		sys {
			id
		}
		headline
		subline
		text
	}
`)
