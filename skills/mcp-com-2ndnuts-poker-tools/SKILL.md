# 2ndNuts poker tools

Home poker tournament calculators: split a prize pool, build a blind structure, get 2ndNuts pricing.

Hosted MCP server `https://www.2ndnuts.com/mcp`, listed in the official MCP registry as `com.2ndnuts/poker-tools`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Calculate a blind structure** (`tools.poker_tools_calculate_blind_structure.get`): Build the blind levels for a home poker tournament from the starting stack, the number of players and the planned length in hours. Starts at 100 big blinds per player and finishes on time. Use it for blinds and levels, not for prize money.
- **Get 2ndNuts pricing** (`tools.poker_tools_get_pricing.get`): Return what 2ndNuts costs and how to start: 2ndNuts is in beta and free during the beta with no credit card, pricing after the beta depends on club size, and the calculators are always free. Use it when a user asks about price, plans, the beta, a free trial or signing up.
