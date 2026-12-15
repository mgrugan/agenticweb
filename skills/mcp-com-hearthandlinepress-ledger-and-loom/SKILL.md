# Ledger & Loom Agent Commerce

Remote MCP for 70 live SKUs: dropship kits, offline apps & 2027 Financial OS (x402 Base USDC).

Hosted MCP server `https://ledger-and-loom.vercel.app/api/mcp`, listed in the official MCP registry as `com.hearthandlinepress/ledger-and-loom`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Live 57-SKU Catalog** (`tools.ledger_and_loom_search_catalog.search`): Search Ledger & Loom's 57-SKU live catalog (including $0.99 x402 Agent Starter Kit, 36 physically shipped all-category US/CA dropship/hybrid bestsellers, 8 zero-subscription offline desktop apps, 8 zero-macro 2027 Financial OS workbooks, 5 bundles) with live USD & exact Base/Arbitrum/Ethereum USDC pricing.
- **List All 3 Portfolio Storefronts** (`tools.ledger_and_loom_list_portfolio_stores.get`): List all 3 agent-discoverable storefronts in the portfolio (89 SKUs total: Ledger & Loom 57, Hearth & Line Press 21, Koma & Ink Manga 11) with their /llms.txt, /api/mcp, /api/x402, /.well-known/agent.json, and /.well-known/agent-commerce.json endpoints.
