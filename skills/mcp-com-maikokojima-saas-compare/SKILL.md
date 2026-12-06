# SaaS Compare

Sourced B2B SaaS pricing, free tiers and status. Compare tools and estimate monthly cost.

Hosted MCP server `https://saas-compare.maikokojima.com/mcp`, listed in the official MCP registry as `com.maikokojima/saas-compare`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List categories** (`tools.saas_compare_list_categories.get`): Returns the SaaS categories covered, product counts, number of recent YC companies, and the usage inputs each category accepts for estimates. Call first if unsure what is covered. Current categories: kintai = Time & attendance (Japan); agent-observability = AI agent observability & evaluation; ai-coding = AI coding tools; agent-runtime = Agent runtime & sandboxes; llm-gateway = LLM gateways & inference routing; qa-testing = QA, testing & CI; incident-response = Incident response & production debugging; voice-agents = Voice AI agents; web-data = Web search & scraping APIs for agents; vector-db 
- **Search SaaS products** (`tools.saas_compare_search_products.search`): Filter by category, keyword (product name, use case or tag, e.g. Cursor, sandbox, on-call), region, recent-YC vs established, free tier, and public pricing. Pass usage to compute a monthly estimate for each product and sort cheapest first; max_monthly_budget drops products over budget. Products without a computable price are kept at the end. An unknown category returns the list of covered categories.
