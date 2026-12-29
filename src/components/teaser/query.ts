import { graphql } from "#/graphql/cms"

export const teaserItemFragment = graphql(/* GraphQL */ `
	fragment TeaserItem on TeaserItem {
		__typename
		sys {
			id
		}
		contentCollection(limit: 2) {
			items: items {
				... on Content {
					...Content
				}
				... on Media {
					...Media
				}
			}
		}
		contentStyle
		specialColor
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
		headline
		subline
		carousel
		size
		scatter
		contentStyle
		contentCollection {
			items: items {
				... on TeaserItem {
					...TeaserItem
				}
			}
		}
	}
`)
