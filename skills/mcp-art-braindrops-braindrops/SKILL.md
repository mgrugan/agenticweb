# BrainDrops

Search BrainDrops AI art and get any piece's permanent Arweave and IPFS copies.

Hosted MCP server `https://braindrops.art/mcp`, listed in the official MCP registry as `art.braindrops/braindrops`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search BrainDrops** (`search.braindrops_search_braindrops.search`): Search BrainDrops AI art collections and pieces by title, artist, collection, trait, or "collection number" (e.g. "loops 42", "podgans 6"). Returns matching collections and pieces with links.
- **List BrainDrops collections** (`search.braindrops_list_collections.get`): List every BrainDrops collection with artist, size and release date.
- **List BrainDrops collectors** (`search.braindrops_list_collectors.get`): The BrainDrops collector leaderboard: collector profiles with how many pieces and collections they hold, set badges (complete set, Day One) and per-collection counts. Filter by collection or name; sort by pieces, collections, newest or name.
- **BrainDrops platform stats** (`search.braindrops_get_stats.get`): Platform totals: collections, pieces, artists, unique wallets, collector profiles, complete and Day One sets, and holders per collection.
- **How BrainDrops is preserved** (`search.braindrops_get_archive_info.get`): Explain how BrainDrops art is permanently preserved (Ethereum, Arweave, IPFS pinning, offline archives) and how to verify a copy.
