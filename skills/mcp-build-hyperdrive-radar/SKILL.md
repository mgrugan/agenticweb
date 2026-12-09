# Radar — App Store Opportunity Intelligence

Live US App Store Meltdown Index & Thin-SERP Finder: review revolts, weak SERPs, and ASO packs.

Hosted MCP server `https://appstoreradar.com/mcp`, listed in the official MCP registry as `build.hyperdrive/radar`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List App Store meltdowns** (`shopping.radar_list_meltdowns.get`): US iOS apps people pay for (an in-app purchase or an upfront price) whose users are revolting right now, ranked by Meltdown Score (0-100: recent 1-2★ share, acute themes like surprise paywalls / ads / broken updates / forced login, worsening trend, revenue footprint). Use to find incumbents to beat.
- **Find thin App Store SERPs** (`shopping.radar_find_thin_serps.search`): App Store keywords people type, with Popularity (0-100, from how few letters Apple's autocomplete needs to suggest it) and Difficulty (0-100, from the top 5's ratings and how many are named for the search). Thin ones: the #1 result proves demand (≥5K ratings) while #2-#5 are weak (<500 ratings or <4.3★) and/or nobody sells a lifetime unlock. Ranked by Thin-SERP Score (0-100), or by popularity or ease.
