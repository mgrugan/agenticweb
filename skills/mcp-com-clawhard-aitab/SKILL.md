# AI Tab

Total what you pay for AI subscriptions: monthly, yearly and per day, from list prices.

Hosted MCP server `https://aitab.clawhard.com/mcp`, listed in the official MCP registry as `com.clawhard/aitab`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List AI subscription plans with list prices** (`tools.aitab_aitab_list_ai_plans.get`): Use when the user asks what AI plans cost (ChatGPT, Claude, Gemini, Perplexity, Cursor, Copilot, Midjourney and others), or before aitab_total_ai_subscriptions to look up plan keys. Returns each service with its plans, USD monthly and yearly list prices and the key to pass on. Prices were checked on official pages and carry a checked date; plans marked estimate are unconfirmed. No input.
