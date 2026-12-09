# The Curator

Search and explore taste-led finds in clothing, audio, designed objects and music.

Hosted MCP server `https://curatorapproved.com/api/mcp`, listed in the official MCP registry as `com.curatorapproved/the-curator`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search The Curator** (`media.the_curator_search_curator.search`): Find published Curator selections, newest first. Search literal words across public item facts; combine category and an optional USD price ceiling. Empty query browses the catalog. Returns complete public facts and stable IDs with pagination. Prices are recorded observations; unknown prices do not match maxPrice. To display chosen results as cards, next call render_curator_items.
