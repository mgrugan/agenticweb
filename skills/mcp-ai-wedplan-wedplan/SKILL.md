# wedplan.ai

Search wedding venues and vendors; sign in to plan a wedding: guests, budget, timeline, layouts.

Hosted MCP server `https://wedplan.ai/mcp`, listed in the official MCP registry as `ai.wedplan/wedplan`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **What can WedPlan help me do?** (`search.wedplan_discover_features.get`): Discover current WedPlan features for couples, venues, vendors and guests. Returns benefits, sample requests, requirements, real callable tools and honest website-only or planned limits. Use when the person asks what you could help them do. Omit goal for the full menu. Audience is relevance, never authorization.
- **Find published planning guides** (`search.wedplan_search_planning_guides.search`): Search WedPlan learning guides for couples, venues or vendors by words in their titles and summaries. Public, paginated; does not read or post customer discussions.
- **Search wedding venues** (`search.wedplan_search_venues.search`): Search wedplan.ai's public wedding-venue directory (mostly Michigan). Filter by place (a city, address or ZIP in "near", or lat/lng) and radius, guest count, indoor/outdoor, a price ceiling, venue type, name text, and venues the big wedding guides (WeddingWire, Zola) miss. Results are sorted by distance when a place is given, and each carries its wedplan.ai URL, a photo URL and data provenance. Page with offset/next_offset.
