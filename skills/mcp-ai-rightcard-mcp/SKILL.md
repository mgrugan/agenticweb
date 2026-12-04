# RightCard

Which of your credit cards to use at any store, from verified bank data. No bank login.

Hosted MCP server `https://mcp.rightcard.ai/mcp`, listed in the official MCP registry as `ai.rightcard/mcp`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find card ids** (`shopping.mcp_search_cards.search`): Search RightCard's catalog by card or issuer name to get the ids to pass into best_card. Verified cards first; unverified cards are flagged, never hidden.
- **Rotating 5% windows** (`shopping.mcp_rotating_calendar.get`): Live and upcoming rotating-category windows (Freedom Flex, Discover it, Citi Dividend…) and permanent merchant benefits, from the same verified data as the app. Optionally filter by card id.
