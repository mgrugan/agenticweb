# gamecollecting.app

Video game prices from completed eBay and Vinted sales, by platform, region, edition and condition.

Hosted MCP server `https://gamecollecting.app/mcp`, listed in the official MCP registry as `app.gamecollecting/price-guide`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search games** (`media.price_guide_search_games.search`): Find video games by name, on every platform or one. Each match comes with its platform, its page URL and what loose, complete and sealed copies typically sell for.
- **List platforms** (`media.price_guide_list_platforms.get`): Every platform the price guide covers, with its slug (for the other tools), its number of games and its page URL.
