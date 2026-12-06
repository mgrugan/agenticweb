# MRR Calendar

Read a founder's Stripe revenue day by day (MRR, ARR, projects, goals) and write calendar notes

Hosted MCP server `https://mcp.mrrcalendar.com`, listed in the official MCP registry as `com.mrrcalendar/mrr-calendar`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get MRR Calendar context** (`tools.mrr_calendar_get_context.get`): Start here. What MRR Calendar is, whether this client is connected, the granted scopes and shared projects, the account's plan and project count, and the links a person opens (connect Stripe, plans, Agents page). Works without a connection.
- **Get the public leaderboard** (`tools.mrr_calendar_get_leaderboard.get`): Public leaderboard of founders who chose to take part (public page active), sorted by a metric such as mrr. Public data, no connection needed.
- **List public revenue events** (`tools.mrr_calendar_list_public_events.get`): Recent public sales, subscriptions and milestones from founders' public pages, optionally for one founder (handle) or one SaaS (domain). Public data, no connection needed.
