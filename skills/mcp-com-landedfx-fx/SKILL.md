# LandedFX

All-in FX quotes and routes between 25 local currencies and stablecoins, after every fee.

Hosted MCP server `https://api.landedfx.com/mcp`, listed in the official MCP registry as `com.landedfx/fx`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Coins and networks** (`tools.fx_list_swap_assets.get`): Every coin that can be sent or received, on every network, with its key, like "USDC:sol".
- **Search the Landed docs** (`tools.fx_search_docs.search`): Search the Landed documentation and API reference. Returns the most relevant sections with links. Use for integration questions.
