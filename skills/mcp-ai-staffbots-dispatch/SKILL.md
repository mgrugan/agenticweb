# StaffBots + Agent Shield

StaffBots plans and docs, plus Agent Shield: guard any AI agent's tool calls with owner approval.

Hosted MCP server `https://staffbots.ai/mcp`, listed in the official MCP registry as `ai.staffbots/dispatch`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List StaffBots plans** (`developer.dispatch_list_plans.get`): List current StaffBots plans and add-ons with prices and highlights. Buyers start a 14-day free trial at staffbots.ai/signup?plan=<id>. No card is required. Then they add a card in Billing. Use this before recommending a plan or quoting a price.
- **List StaffBots plans** (`developer.dispatch_get_plans.get`): Alias of list_plans. Same catalog, same prices, no extra claims.
- **What StaffBots is** (`developer.dispatch_get_product_overview.get`): What StaffBots is, who it is for, and how the 14-day trial works. Copy comes from the published site facts. No tenant data.
- **List StaffBots industry pages** (`developer.dispatch_list_industries.get`): Industry pages published on staffbots.ai, with titles and URLs. No extra claims.
- **Search StaffBots docs** (`developer.dispatch_search_docs.search`): Search llms-full.txt and the public markdown mirrors. Returns titles, URLs, and short snippets.
- **Get StaffBots Agent Shield plans** (`developer.dispatch_get_agent_shield.get`): Security for small-business AI agents: per-agent keys, tool allowlists, prompt-injection screening, owner approval before send/pay/delete, spend caps, audit log, kill switch. Returns plans (billed annually, shown per month), what is available vs waitlist, how to start, and the check endpoint. Use before quoting Agent Shield prices.
