import { graphql } from "#/graphql/cms"

export const AssetFragment = graphql(/* GraphQL */ `
	fragment Asset on Asset {
		sys {
			id
		}
		height
		width
		url
		title
	}
`)

export const MediaFragment = graphql(/* GraphQL */ `
	fragment Media on Media {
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
