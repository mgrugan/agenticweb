# e/acc

AI news for agents: daily, weekly and monthly briefings, trending events and model prices. No key.

Hosted MCP server `https://e-acc.ai/api/mcp`, listed in the official MCP registry as `ai.e-acc/eacc`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **eacc_get_latest** (`media.eacc_eacc_get_latest.get`): Get the latest e/acc items for a 24-hour or 7-day briefing. Prefer selected mode unless the user explicitly asks for every public item. Do not use this for named-topic search or multi-source event context.
- **eacc_get_hot_topics** (`media.eacc_eacc_get_hot_topics.get`): Get the current e/acc Top 10 with each event's one-based rank. Use this for 'what is hot now' and to discover valid story public IDs; use eacc_get_latest for a chronological news list. Internal heat scores are not returned.
- **eacc_get_daily** (`media.eacc_eacc_get_daily.get`): Get e/acc's edited daily overview, either the latest issue or a real YYYY-MM-DD date. Use this when the user asks for a daily report rather than a raw chronological list.
- **eacc_get_weekly** (`media.eacc_eacc_get_weekly.get`): Get e/acc's edited weekly report: the week's most important events chosen from its dailies, grouped by section, with an overview. Use this for what happened this week or in a given ISO week; omit week for the latest.
