# OpenRobotKits

Live prices, stock, sellers for open-source robot kits (SO-101, Stringman). Read-only, no sign-in.

Hosted MCP server `https://openrobotkits.com/mcp`, listed in the official MCP registry as `com.openrobotkits/openrobotkits`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search robots** (`finance.openrobotkits_search_robots.search`): Find open-source robot kits by words, type or budget. Returns up to 10 robots with the lowest in-stock USD price, stock state, license and page link. Call with no arguments to list everything.
