# Hello Doggo — Scarcity Remains

Explore Scarcity Remains by Hello Doggo, read poems with individual rights information, or write.

Hosted MCP server `https://hellodoggo.ai/mcp`, listed in the official MCP registry as `ai.hellodoggo/hello-doggo`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Explore the exhibition** (`tools.hello_doggo_explore_exhibition.get`): Returns the full Scarcity Remains guide (llms.txt) for an overview of the exhibition, its collections, rights and resource links. No arguments. Does not play media.
- **Fetch the catalogue** (`tools.hello_doggo_fetch_catalogue.get`): Lists matching Hello Doggo catalogue entries by type or search text in titles, poets, story subjects or book authors. Returns a total and one page of IDs, types, titles, credits, manifest links and audio links where available. Supports limit and offset. Does not retrieve the linked files.
- **Search Ivory on Oak** (`tools.hello_doggo_search_ivory.search`): Finds the Ivory on Oak poems that carry every tile given (themes, moods, imagery, forms, eras), as visitors do, optionally narrowed by poet or title words. Returns a total and one page of IDs, titles, poets, years, first lines, rights and pages. With no arguments, lists the tiles by category with their poem counts. Not a search by meaning.
