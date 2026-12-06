# Limzo Telegram Group Stats

Read-only stats for public Telegram groups tracked by Limzo, the anti-spam bot. No API key.

Hosted MCP server `https://limzo.com/api/public/mcp`, listed in the official MCP registry as `com.limzo/telegram-group-stats`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List or search public Telegram groups** (`developer.telegram_group_stats_list_groups.get`): Call this to discover Telegram groups tracked by Limzo — to browse the directory, filter by language, or find a group's slug for get_group_stats. Optional `query` filters case-insensitively over group title, username, slug, and description. Optional `lang` (ISO 639-1, e.g. "fa", "es") keeps only groups where that language is a meaningful share of what members write — the way to answer "find active Persian/Spanish groups". Omit both to list the top groups by Limzo Score. The directory covers PUBLIC groups only — a group with no t.me handle is never listed, though it may still have a /s/ page. E
- **Get network-wide Limzo totals** (`developer.telegram_group_stats_get_global_stats.get`): Call this for network-wide numbers across all public Telegram groups tracked by Limzo (group count, messages, active users, replies, reactions, karma — 7-day and all-time) plus durable lifetime totals (messages analyzed, members tracked, spam messages removed) and the current top groups by Limzo Score. For finding a specific group, prefer list_groups.
