import { graphql } from "#/graphql/cms"

export const contentFragment = graphql(/* GraphQL */ `
	fragment Content on Content {
		__typename
		sys {
			id
		}
		headline
		subline
		text
	}
`)
