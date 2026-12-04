# Accent site content

Search Accent's public website and get non-binding budgetary estimates from published plan prices.

Hosted MCP server `https://www.accentvoice.com/agent/mcp`, listed in the official MCP registry as `com.accentvoice/site`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search accentvoice.com** (`search.site_site_search.search`): Search the published content of www.accentvoice.com (pages, blog posts, products, customer stories). Plain questions work: filler words are ignored, results are ranked by how many terms match (title first), and broad questions return the overview pages. Returns up to `limit` results with collection, slug (absent for pages), route, title and score. Use site_get to read a result in full.
- **Content release in use** (`search.site_site_status.get`): The schema version and release stamp (git, build time, digest) of the content being served. It equals the stamp in /agent/content-index.json.
- **Budgetary monthly price estimate (non-binding)** (`search.site_get_budgetary_quote.get`): Non-binding monthly estimate for Accent cloud phone and team messaging plans at the published 36-month rates on https://www.accentvoice.com/plans-pricing/ (users × per-user plan price, plus published add-ons). Month-to-month, other terms and annual-billing online-order pricing are not quoted here: request a formal quote. Omit plan to get every plan; monthly.low_from / high_from name the plan behind each end of the range (each plan carries its tagline, e.g. Team is team messaging). Excludes taxes, fees, usage and one-time charges. Each estimate lists the plan's included features as published on
