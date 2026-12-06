# ExtremeHiFi: HiFi Gear Finder

Find hifi speakers, amps, DACs, turntables, and headphones, with used deals and dealers near you.

Hosted MCP server `https://mcp.extremehifi.com/mcp`, listed in the official MCP registry as `com.extremehifi/mcp`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Plan a hifi system for a budget** (`search.mcp_plan_hifi_system.get`): Use when someone wants a whole setup rather than one product: 'build me a stereo for $3,000', 'a vinyl setup for my living room', 'a headphone rig under $1,500'. Splits the budget across the parts, suggests one or two real products for each with prices and links, and checks the amplifier and speakers suit each other.
- **Find used hifi deals** (`search.mcp_find_used_hifi.search`): Use when someone wants used or second-hand audio gear, a bargain, or the best deals: 'used McIntosh amps', 'cheapest used LS50s', 'used tube DAC deals'. Finds products with used listings for sale now, best discount first, with how many are listed, the lowest asking price, and how that compares with the typical used price. The listings themselves are on each product's ExtremeHiFi page.
- **Find curated hifi best-of lists** (`search.mcp_find_hifi_lists.search`): Use when someone wants a shortlist or best-of list: best DACs, best headphones under $500, best tube amps, R2R DACs, Italian hifi brands. Finds ExtremeHiFi's curated lists with what each covers and its link.
- **Search ExtremeHiFi** (`search.mcp_search.search`): Searches ExtremeHiFi's hifi products and returns ids for fetch. Built for deep research, which reads each result in full with fetch.
