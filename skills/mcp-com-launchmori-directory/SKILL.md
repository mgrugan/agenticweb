# LaunchMori

Search public LaunchMori listings of indie, SaaS and AI products. Read-only.

Hosted MCP server `https://launchmori.com/mcp`, listed in the official MCP registry as `com.launchmori/directory`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search LaunchMori products** (`search.directory_search_products.search`): Search products listed on LaunchMori, a launch directory for makers, startups, SaaS and AI tools. Returns public listing data: name, tagline, website, category, pricing model, community votes and the LaunchMori listing URL. Use compact for shorter results. Each product includes a match_reason when a keyword or filter matched. If no products match, follow next_call. Vote counts are LaunchMori community votes only, not a quality rating.
- **List new LaunchMori launches** (`search.directory_list_new_launches.get`): List products that makers launched on LaunchMori in the last few days, newest first. Use this for questions like "what launched this week?". Only maker-submitted launches are included, not imported catalog entries. Returns the same public listing fields as search_products.
- **List LaunchMori categories** (`search.directory_list_categories.get`): List LaunchMori product categories with their slugs and the number of published products in each.
