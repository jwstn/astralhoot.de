import { graphql } from "#/graphql/cms"

export const pageQuery = graphql(/* GraphQL */ `
	query PageTopLevelCollection($identifier: String!, $locale: String) {
		pageCollection(
			limit: 1
			where: { identifier: $identifier }
			locale: $locale
		) {
			items {
				__typename
				sys {
					id
				}
				title
				identifier
				contentCollection(limit: 10) {
					items {
						__typename
						... on Hero {
							...Hero
						}
						... on Teaser {
							...Teaser
						}
						... on LeftRightImageText {
							...LeftRightImageText
						}
					}
				}
			}
		}
	}
`)

// TODO[JW]: fix the bug where the page does not render if hero or teaser is not included in contentCollection items
