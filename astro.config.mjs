// @ts-check

import mdx from "@astrojs/mdx"
import sitemap from "@astrojs/sitemap"
import node from "@astrojs/node"
import { defineConfig } from "astro/config"

import tailwindcss from "@tailwindcss/vite"

import react from "@astrojs/react";

// https://astro.build/config
export default defineConfig({
    site: "https://astralhoot.de",
    integrations: [mdx(), sitemap(), react()],
    adapter: node({ mode: "standalone" }),
    server: { host: true },
    output: "server",
    fonts: [],
    vite: {
        plugins: [tailwindcss()],
    },
})