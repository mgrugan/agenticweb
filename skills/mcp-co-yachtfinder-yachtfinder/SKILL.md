# YachtFinder

Search about 20,000 yachts for sale, charter and sold, with where AIS last placed each one.

Hosted MCP server `https://mcp.yachtfinder.co/mcp`, listed in the official MCP registry as `co.yachtfinder/yachtfinder`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find yachts** (`search.yachtfinder_find_yachts.search`): Search YachtFinder's catalog of more than 20,000 yachts by builder, length, asking price, build year, status (for sale, for charter, reported sold, not for sale) and place. Returns up to 25 yachts, longest first by default, each with her status, the broker's asking price, YachtFinder's estimate where her page shows one, and a link to her page on yachtfinder.co. `near` keeps yachts whose AIS position, as the site publishes it, lies within `radius_km` of a named harbor or anchorage; `listed_in` matches the town or country the broker's listing states. A yacht listed by more than one brokerage is 
