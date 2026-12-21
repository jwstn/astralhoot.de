// contentful.config.ts
export default {
    blocks: {
        Hero: { maxDepth: 2 },
        Page: { maxDepth: 10 },
    },
    // optional, per-type overrides
    richTextSelection: "json",
}
