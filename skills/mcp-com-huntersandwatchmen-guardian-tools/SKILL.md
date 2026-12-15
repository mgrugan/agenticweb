# Guardian Tools

The honest catalog for agents: watchman-verified listings, verified price history, store directory.

Hosted MCP server `https://huntersandwatchmen.com/api/mcp`, listed in the official MCP registry as `com.huntersandwatchmen/guardian-tools`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List the Store Directory** (`shopping.guardian_tools_list_stores.get`): Coverage: every store standing in the catalog (the Store Directory, for agents) — each store's name, home domains, country where the record itself states it, the aisles it stands in with counts, its listing count, how many of its listings carry the watchman stamp vs the eye standing, and its newest verification time. Stores are ordered by listing count, largest first. Country is printed only where the store's own record states it (its domain's country ending, or a single-country currency in its prices) — never guessed.
- **Read Recent Shelf Changes** (`shopping.guardian_tools_recent_changes.get`): What changed on the shelf and at the doors (Guardian Tools changes feed): recorded events, newest first — new listings, price changes, pulls, new doors and tools. Pass `since` (ISO timestamp) to see only events at or after that moment. An unchanged shelf produces no entries.
- **List the Catalog's Aisles** (`shopping.guardian_tools_list_categories.get`): List the catalog's aisles (category pages): slug, name, page URL, what the aisle is, how many verified listings stand in it, and their ids. Aisles with zero listings are under hunt — the catalog stocks only what its watchman can verify, and says so on the page.
