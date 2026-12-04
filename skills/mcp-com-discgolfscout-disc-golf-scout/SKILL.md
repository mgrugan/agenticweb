# Disc Golf Scout

Disc golf disc resale prices from real eBay sales, US store stock, new drops and deals.

Hosted MCP server `https://www.discgolfscout.com/mcp`, listed in the official MCP registry as `com.discgolfscout/disc-golf-scout`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **New disc releases in stores** (`shopping.disc_golf_scout_recent_drops.get`): Disc golf discs that just went on sale (new releases) at the US stores Disc Golf Scout checks every 10 minutes, newest first, with which stores listed them and whether any are still in stock. Every answer includes the source (Disc Golf Scout), a link to the matching page and citation text.
- **Disc golf deals** (`shopping.disc_golf_scout_deals.get`): In-stock disc golf discs priced well below normal at US stores right now: either marked down against the usual store price, or priced under what the same run typically resells for new on eBay. Biggest discount first. Every answer includes the source (Disc Golf Scout), a link to the matching page and citation text.
