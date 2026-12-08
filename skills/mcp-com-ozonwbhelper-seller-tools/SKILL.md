# Ozon WB Helper - Seller Tools

Read-only seller tools: Ozon and WB category commissions plus OGL profit calculation.

Hosted MCP server `https://ozonwbhelper.com/mcp/seller-tools`, listed in the official MCP registry as `com.ozonwbhelper/seller-tools`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Ozon 佣金数据版本与一级类目 / Ozon dataset info** (`tools.seller_tools_get_ozon_commission_dataset.get`): Get Ozon commission dataset version, effective date, supported fulfilment methods, price tiers and the full level-1 category list with child counts. Call this before browsing categories.
- **搜索 Ozon 佣金类目 / Search Ozon categories** (`tools.seller_tools_search_ozon_commission_categ.search`): Search Ozon commission categories by Chinese/Russian/English keyword. Returns ranked candidates with full l1/l2/l3 paths and category keys. Multiple candidates require explicit user selection before requesting rates.
- **WB FBS 佣金数据版本与一级类目 / WB dataset info** (`tools.seller_tools_get_wb_commission_dataset.get`): Get WB FBS commission dataset version, effective date, fulfilment scope and the full level-1 category list. Call this before browsing WB categories.
- **搜索 WB FBS 佣金类目 / Search WB categories** (`tools.seller_tools_search_wb_commission_categor.search`): Search WB FBS commission categories by Chinese/Russian/English keyword. Returns ranked candidates with level path, category key and rate in basis points. Multiple candidates require explicit user selection.
