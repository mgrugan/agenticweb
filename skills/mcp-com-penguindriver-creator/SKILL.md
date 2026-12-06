# 網紅開團合規工具箱

網紅開團合規工具箱：開團廣告用語、定價、稅務與上架。台灣繁體中文 MCP 工具。

Hosted MCP server `https://creator.penguindriver.com/mcp`, listed in the official MCP registry as `com.penguindriver/creator`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **檢查台灣食品或化粧品廣告文案是否含涉及醫療效能、誇大不實的違規詞** (`tools.creator_check_ad_claims.get`): 檢查台灣食品或化粧品廣告文案是否含涉及醫療效能、誇大不實的違規詞，回傳命中詞、風險等級、罰則與可用說法。
- **查台灣公司** (`tools.creator_lookup_supplier_company.search`): 查台灣公司：驗證統一編號檢查碼，並查經濟部公司登記狀態、代表人、資本額、地址。
- **開團上架前合規清單** (`tools.creator_listing_checklist.get`): 開團上架前合規清單。categories 可多選：food,cosmetic,electric,toy,medical,general
- **台灣公平會薦證廣告** (`tools.creator_endorsement_rules.get`): 台灣公平會薦證廣告（業配）規範：揭露義務、廣告主罰則、網紅連帶責任。
- **台灣電商平台** (`tools.creator_platform_fees.get`): 台灣電商平台（蝦皮一般賣家、商城）2026 抽成與金流費率，對比自架官網。
