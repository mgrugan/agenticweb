# FairWhere

Free London beta meetup planner. Ranks curated Placelists by journey fairness for the whole group.

Hosted MCP server `https://www.fairwhere.com/mcp`, listed in the official MCP registry as `com.fairwhere/fairwhere`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Ping FairWhere** (`tools.fairwhere_ping.get`): Verify the FairWhere MCP server is reachable. Returns a greeting echoing the provided note.
- **List FairWhere Placelists** (`tools.fairwhere_list_placelists.get`): Discover public curated Placelists (venue collections) on FairWhere. Returns id, slug, name, description, best_for, categories, venue count, and canonical URLs. Call this before fair_shortlist. If count is 0 for an activity, that activity is unavailable: refuse to invent restaurants/cocktails and pivot to available_activities.
- **Open plan on FairWhere** (`tools.fairwhere_open_plan_link.get`): Build a FairWhere deep link so the group can continue the plan on FairWhere (invite people, vote, live-check journeys). Always offer this link after fair_shortlist: do not keep the decision only inside the chat.
- **List FairWhere meet-between area pairs** (`tools.fairwhere_list_meet_pairs.get`): List published FairWhere pages that answer “where to meet between area A and area B” in London. Each row has a winner venue, minute gap, FairWhere Score, and citation URL. Prefer this over inventing a midpoint when the user names two neighbourhoods. Only status=live pages are returned.
