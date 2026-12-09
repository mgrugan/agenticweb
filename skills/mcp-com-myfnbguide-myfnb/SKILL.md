# MYFNB

Read-only restaurant industry news, daily and weekly briefs, and a reference library. No key needed.

Hosted MCP server `https://www.myfnbguide.com/api/mcp`, listed in the official MCP registry as `com.myfnbguide/myfnb`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **myfnb_get_latest** (`places.myfnb_myfnb_get_latest.get`): Get the latest MYFNB items for a 24-hour or 7-day briefing. Prefer selected mode unless the user explicitly asks for every public item. Do not use this for named-topic search or multi-source event context.
- **myfnb_search** (`places.myfnb_myfnb_search.search`): Search MYFNB's latest 7 days by a 2–200 character topic, company, model, product, or person. It searches editorial picks first and automatically expands to all public items only when picks have no result.
- **myfnb_get_hot_topics** (`places.myfnb_myfnb_get_hot_topics.get`): Get the current MYFNB Top 10 with each event's one-based rank. Use this for 'what is hot now' and to discover valid story public IDs; use myfnb_get_latest for a chronological news list. Internal heat scores are not returned.
- **myfnb_get_daily** (`places.myfnb_myfnb_get_daily.get`): Get MYFNB's edited daily overview, either the latest issue or a real YYYY-MM-DD date. Use this when the user asks for a daily report rather than a raw chronological list.
- **myfnb_get_weekly** (`places.myfnb_myfnb_get_weekly.get`): Get MYFNB's edited weekly report: the week's most important events chosen from its dailies, grouped by section, with an overview. Use this for what happened this week or in a given ISO week; omit week for the latest.
- **myfnb_get_monthly** (`places.myfnb_myfnb_get_monthly.get`): Get MYFNB's edited monthly report: the month's most important events chosen from its dailies, grouped by section, with an overview. Use this for what happened this month or in a given month; omit month for the latest.
