# Echoo public catalog

Read-only Echoo product facts, pricing, documentation and published writing skills.

Hosted MCP server `https://www.echoo.ai/mcp`, listed in the official MCP registry as `ai.echoo.www/public-catalog`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Echoo skills** (`shopping.public_catalog_search_echoo_skills.search`): Find published skills using generic task keywords such as tone or translate. Returns source links, not generated writing.
- **Read Echoo product facts** (`shopping.public_catalog_get_echoo_product_facts.get`): Read current requirements, context tools and introductory credits from the public product catalog.
- **Read Echoo pricing** (`shopping.public_catalog_get_echoo_pricing.get`): Read published plans and credit policy. Business is quoted; this tool cannot purchase or change subscriptions.
- **Read Echoo documentation** (`shopping.public_catalog_get_echoo_documentation.get`): Read one of the fixed public setup, CLI, MCP or privacy documents. No arbitrary URL fetching.
