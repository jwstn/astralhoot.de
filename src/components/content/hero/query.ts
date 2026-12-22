import { graphql } from "#/graphql/cms"

export const heroFragment = graphql(/* GraphQL */ `
	fragment Hero on Hero {
		__typename
		sys {
			id
		}
		headline
		backgroundImage {
			url
			title
			description
			width
			height
		}
	}
`)
