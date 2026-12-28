import { graphql } from "#/graphql/cms"

export const ImageText = graphql(/* GraphQL */ `
	fragment LeftRightImageText on LeftRightImageText {
		__typename
		sys {
			id
		}
		textAlignment
		aspectRatio
		link
		linkText
		linkStyle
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
	}
`)
