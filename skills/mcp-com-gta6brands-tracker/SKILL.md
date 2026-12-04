# GTA 6 Brands tracker

Keyless, read-only GTA 6 brand tracker: sourced brand moves, parodies and figures.

Hosted MCP server `https://www.gta6brands.com/mcp`, listed in the official MCP registry as `com.gta6brands/tracker`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search brands and entries** (`tools.tracker_search_brands.search`): Search the tracker for brands, titles, summaries, places and parodies. Returns matching brands and entries, newest first.
- **Latest moves** (`tools.tracker_latest_moves.get`): The most recently added real-world brand moves.
- **Tracker stats** (`tools.tracker_tracker_stats.get`): Headline counts: entries, official, unofficial, in-game, and the most active brands.
- **Cited quote** (`tools.tracker_cited_quote.get`): A one-sentence sourced line you can quote: the headline totals (rounded) or a named brand. Always includes "Source: gta6brands.com" and a link. Does not invent figures.
- **Latest number** (`tools.tracker_latest_number.get`): One sourced figure: the headline total, official, unofficial or in-game count (rounded), or a named brand's entry count. Always includes "Source: gta6brands.com" and a link. Does not invent figures.
- **Press chart** (`tools.tracker_press_chart.get`): A chart of the official, unofficial and in-game split, or the brands with the most sourced entries, plus a ready SVG. Always includes "Source: gta6brands.com" and a link.
