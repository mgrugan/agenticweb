# Grabient

Color palettes and gradients: search the gallery, make palettes and keep them in a Grabient account.

Hosted MCP server `https://grabient.com/mcp`, listed in the official MCP registry as `com.grabient/grabient`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search palettes** (`search.grabient_search_palettes.search`): Search Grabient's gallery of color palettes and gradients by color, mood, theme or brand colors, or browse its popular, rising, newest and hot ones. `query` takes words in any language, hex codes, or a palette's seed or address for palettes like it. `colors` takes up to 5 hex colors the palettes come near. With neither, `order` lists the gallery. `read` gives the `words` understood and the ones `notRead`, and `page` reads on to `total`.
- **Search collections** (`search.grabient_search_collections.search`): Search Grabient's public collections of color palettes and gradients by theme or use, or list the most popular. Each is an ordered list of up to 100 palettes with a title, a description and tags. `first` is the addresses of its first six, each in its view there.
