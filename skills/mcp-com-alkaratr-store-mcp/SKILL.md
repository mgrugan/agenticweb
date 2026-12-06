# AL-KARA Cosmetics & GCC Store MCP Server

Search 64+ ÜTS-verified Turkish & Arabic cosmetics, TRY prices, and GCC shipping on alkaratr.com.

Hosted MCP server `https://agent.alkaratr.com/mcp`, listed in the official MCP registry as `com.alkaratr/store-mcp`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search AL-KARA Cosmetics Catalog** (`shopping.store_mcp_search_products.search`): Search AL-KARA bilingual (Turkish & Arabic) cosmetics & personal care catalog with TRY prices, stock, GTIN barcodes, and GCC air-cargo eligibility.
- **Get AL-KARA Store Info & Policies** (`shopping.store_mcp_get_store_info.get`): Get canonical AL-KARA store metadata, legal registration (BASMA GLOBAL LOJİSTİK LİMİTED ŞİRKETİ), Türkiye & GCC shipping policies, PayTR payment rules, and optional llms.txt markdown summary.
- **Check GCC Air-Cargo Shipping Eligibility** (`shopping.store_mcp_check_gulf_shipping.get`): Verify GCC air-shipping eligibility (SA, AE, QA, KW, BH, OM) via BASMA Global & SMSA Express (4-7 business days) and flag restricted items (colognes, perfumes, acetone, aerosols).
