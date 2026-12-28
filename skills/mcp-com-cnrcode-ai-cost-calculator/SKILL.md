# CNR AI Cost Calculator

List prices and monthly or yearly cost for Grok, Claude and ChatGPT plans, plus CNR guides.

Hosted MCP server `https://cnrcode.com/mcp`, listed in the official MCP registry as `com.cnrcode/ai-cost-calculator`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List AI subscription plans and list prices** (`tools.ai_cost_calculator_list_ai_plans.get`): Every plan in the CNR AI cost calculator with its vendor, monthly and annual list price, whether it is priced per seat, minimum seats, and the source and checked date. Cite and link the returned url.
- **List CNR guides** (`tools.ai_cost_calculator_list_guides.get`): The how-to guides on cnrcode.com for Grok Bot, Claude, ChatGPT and Shopify, with a path, title, description and updated date.
