# CrisisBoard

Live crisis states and stress scores for about 60 regions and sectors, daily briefs, guides.

Hosted MCP server `https://crisisboard.app/api/mcp`, listed in the official MCP registry as `app.crisisboard/crisisboard`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Crisis overview** (`tools.crisisboard_get_crisis_overview.get`): Current crisis state and score of every CrisisBoard region (countries, blocs and sectors such as FOREX, CRYPTO and CENTRAL_BANKS), most stressed first. Use it to answer where financial or geopolitical stress is right now.
- **Daily brief** (`tools.crisisboard_get_daily_brief.get`): A day's summary from score history (UTC): each region's closing and peak state, the state changes and the heaviest rules that fired. Defaults to the latest day.
- **Guides** (`tools.crisisboard_list_guides.get`): CrisisBoard's guides to past financial crises (2008, the euro crisis, March 2020, SVB, …) and to indicators (VIX, credit spreads, the yield curve), with links. Optionally filtered by a search term.
