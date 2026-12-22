import { graphql } from "#/graphql/cms"

export const teaserItemFragment = graphql(/* GraphQL */ `
	fragment TeaserItem on TeaserItem {
		__typename
		sys {
			id
		}
		content {
			... on Content {
				...Content
			}
		}
		contentStyle
		link
		linkStyle
		linkText
	}
`)

export const teaserFragment = graphql(/* GraphQL */ `
	fragment Teaser on Teaser {
		__typename
		sys {
			id
		}
		title
		carousel
		contentCollection {
			items: items {
				... on TeaserItem {
					...TeaserItem
				}
			}
		}
	}
`)
