import { graphql } from "#/graphql/cms"

export const AssetFragment = graphql(/* GraphQL */ `
	fragment Asset on Asset {
		__typename
		sys {
			id
		}
		height
		width
		url
		title
		description
	}
`)

export const MediaFragment = graphql(/* GraphQL */ `
	fragment Media on Media {
		__typename
		sys {
			id
		}
		title
		imageMobile {
			...Asset
		}
		imageDesktop {
			...Asset
		}
	}
`)
