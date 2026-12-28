# Cadence Ridge

Automation help for small businesses: prices, guides, cost estimates, and audit requests.

Hosted MCP server `https://cadenceridge.com/mcp`, listed in the official MCP registry as `com.cadenceridge/cadence-ridge`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Cadence Ridge overview** (`tools.cadence_ridge_get_company_overview.get`): What Cadence Ridge does, who it is for (small and mid-sized businesses), the six team areas it automates, how an engagement starts, and the main page URLs.
- **Pricing and offers** (`tools.cadence_ridge_get_pricing.get`): Current published pricing: free 30-minute Automation Audit, paid Systems Diagnostic, the four build/partnership tiers with starting prices and typical ranges, and the Quick Win timeline. Ranges, not quotes.
- **Blog posts** (`tools.cadence_ridge_list_guides.get`): Plain-English blog posts and how-to guides (administrative work, procurement, HR, sales follow-up, AI agents, compliance, customer support, internal requests, vendor exits, and eCommerce operations), with URLs and Markdown versions.
- **Estimate the cost of manual ops work** (`tools.cadence_ridge_estimate_ops_cost.get`): Estimates hours and dollars a business spends on manual record handling, reporting, and other repetitive work, and the payback of a Workflow Quick Win. Same formula as the site's ops cost calculator. Omitted inputs use the calculator defaults (listed in defaultsUsedFor).
