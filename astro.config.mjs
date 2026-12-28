import mdx from "@astrojs/mdx"
import sitemap from "@astrojs/sitemap"
import node from "@astrojs/node"
import vercel from "@astrojs/vercel"
import { defineConfig } from "astro/config"
import tailwindcss from "@tailwindcss/vite"
import react from "@astrojs/react"

export default defineConfig({
	site: "https://astralhoot.de",
	integrations: [mdx(), sitemap(), react()],
	adapter: process.env.VERCEL ? vercel() : node({ mode: "standalone" }),
	server: { host: true },
	output: "server",
	fonts: [],
	vite: {
		plugins: [tailwindcss()],
	},
})
