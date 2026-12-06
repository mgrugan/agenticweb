# Linkbreakers Docs

Search and read Linkbreakers docs, pricing and QR code templates. Read-only, no auth.

Hosted MCP server `https://linkbreakers.com/mcp`, listed in the official MCP registry as `com.linkbreakers/docs-mcp`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Linkbreakers docs** (`search.docs_mcp_search_docs.search`): Search the Linkbreakers help center, guides and integrations, the public QR code design templates or the public page theme templates. Returns ranked results with their URL, Markdown URL and a snippet; read a help article in full with get_article.
- **Get Linkbreakers pricing and features** (`search.docs_mcp_get_pricing.get`): Return the current Linkbreakers plans with prices in USD per month, plan limits, signup links, how to reach sales for Enterprise, and the features included in every plan with the help article that explains each.
