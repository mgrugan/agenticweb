# MeWe Gig

Search local tasks, estimate prices, draft and post service jobs on the MeWe Gig marketplace.

Hosted MCP server `https://mewegig.com/mcp`, listed in the official MCP registry as `com.mewegig/marketplace`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List categories** (`shopping.marketplace_list_categories.get`): All task categories (slug + name).
- **List cities** (`shopping.marketplace_list_cities.get`): Cities where the marketplace operates, with currency.
- **Search tasks** (`shopping.marketplace_search_tasks.search`): Search open tasks by text, category, city, location radius, remote-only and budget (major units).
- **Draft a task with AI** (`shopping.marketplace_draft_task.get`): Turn a rough request in any language into a structured task draft (does not post it).
