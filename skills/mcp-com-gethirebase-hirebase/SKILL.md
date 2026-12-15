# Hirebase

Read-only public product info on Hirebase workforce management software. No auth needed.

Hosted MCP server `https://gethirebase.com/mcp`, listed in the official MCP registry as `com.gethirebase/hirebase`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Product information** (`shopping.hirebase_get_product_info.get`): Returns facts about Hirebase workforce management software for one topic: product overview, capabilities, industries served, or pricing model, with page URLs. Pricing is quote-based and no list prices are published.
- **Search all Hirebase pages** (`shopping.hirebase_search_site.search`): Searches the Hirebase FAQ and every public page, covering hosting, payroll, integrations, comparisons, country guides, compliance and case studies. Returns short answers plus matching pages with their paths. See https://gethirebase.com/developers/.
