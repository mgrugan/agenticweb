# CowMatch Group public planning tools

Read-only dairy planning arithmetic and buyer guide outlines. No sign-in. No prices or suppliers.

Hosted MCP server `https://cowmatchgroup.com/api/public/mcp`, listed in the official MCP registry as `com.cowmatchgroup/public-planning`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Milking parlour throughput arithmetic** (`tools.public_planning_milking_parlour_throughput.get`): Cows per hour, hours per milking session and use of the time window for a parlour, from the caller's own herd, stalls, turns per stall per hour, sessions per day and hours per session. Same arithmetic as the public calculator; not a sizing recommendation.
- **Automatic milking unit slot arithmetic** (`tools.public_planning_automatic_milking_slots.get`): Milkings needed and available per day, slot use and cows per unit for automatic milking units, from the caller's own herd, unit count, milkings per cow per day and milkings per unit per day. Same arithmetic as the public calculator; not a sizing recommendation.
- **Look up a public buyer guide** (`tools.public_planning_buyer_guide_lookup.search`): Without a slug, lists the eight English buyer guides for dairy farm projects with title, summary and address. With a slug, returns that guide's summary, section headings and key points with its public address. An outline, not the full text.
