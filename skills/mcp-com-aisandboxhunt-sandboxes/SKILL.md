# AI Sandbox Hunt

Sourced, dated prices, free tiers, limits and scores for 100+ AI agent sandbox providers.

Hosted MCP server `https://aisandboxhunt.com/mcp`, listed in the official MCP registry as `com.aisandboxhunt/sandboxes`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find AI sandbox providers** (`tools.sandboxes_find_providers.search`): Search and rank the 104 active AI sandbox providers (code sandboxes, dev boxes, cloud browsers, GPU sandboxes, CI runners, coding agents). Filter by category, free tier type, isolation, GPU, self-hosting or a text query. Results are sorted by score in the category (method 1.3 (2026-11-14)), with the comparable price, free tier and a link to the provider page. Every fact comes from the vendor's own pages.
- **Estimate monthly cost** (`tools.sandboxes_estimate_cost.get`): Estimate the monthly bill at list prices for a workload you describe (vCPUs, memory, running hours a month, share of time the CPU is busy), on each provider's cheapest plan that can run it, including the plan fee and any included usage. Compare named providers, or the cheapest in a category. Providers that bill per sandbox size are rounded up to whole units; providers with no usable public rate are listed separately.
- **Recent price changes** (`tools.sandboxes_price_changes.get`): Logged changes to prices, plans, free tiers and limits found by the daily check of every vendor pricing page, newest first, each with the date, before, after and the vendor source URL. Filter by provider slug or start date.
