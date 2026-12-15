# Shoulu Google Indexing & Technical SEO

Zero-auth technical SEO diagnostics (robots.txt, indexability, sitemaps) and Google indexing guides.

Hosted MCP server `https://api.shoulu.co/mcp`, listed in the official MCP registry as `co.shoulu/shoulu`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Shoulu Knowledge Lookup** (`tools.shoulu_shoulu_lookup.search`): Look up verified Google indexing terms, Shoulu credit packs, free SEO tools, comparisons, use cases, or REST API endpoints. Never invents entries (returns not_found=true if absent).
- **Shoulu Published FAQ Search** (`tools.shoulu_shoulu_faq.get`): Return the published Shoulu FAQ entries closest to a question, with canonical source_url citations.
- **Shoulu Indexing Cost Estimator** (`tools.shoulu_shoulu_pricing_estimate.get`): Deterministically calculate the cheapest Shoulu credit pack or custom USDT top-up cost for a target number of URLs.
- **Compare Google Indexing Methods** (`tools.shoulu_shoulu_compare_methods.get`): Return a factual, sourced side-by-side comparison of Shoulu vs Google Official Indexing API, GSC URL Inspection, Omega Indexer, IndexMeNow, SpeedyIndex, Rapid URL Indexer, Sinbyte, Linkdexing, IndexNow, or XML Sitemap.
- **Best Google Indexing Tools Ranked Guide** (`tools.shoulu_shoulu_best_tools_guide.get`): Return structured 2026 "Best X" rankings with Best-For labels, transparent pricing, pros, cons, and direct selection rules.
- **Shoulu Platform Integration Blueprint** (`tools.shoulu_shoulu_integration_blueprint.get`): Return copy-ready integration code and setup steps connecting n8n, WordPress, Shopify, Zapier/Make, GitHub Actions, or Claude/Cursor/ChatGPT to Shoulu.
