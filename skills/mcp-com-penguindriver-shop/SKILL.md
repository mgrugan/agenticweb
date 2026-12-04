# 購物比價紀錄

購物比價紀錄：3C、美妝、家電價格比較。台灣繁體中文 MCP 工具。

Hosted MCP server `https://shop.penguindriver.com/mcp`, listed in the official MCP registry as `com.penguindriver/shop`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **搜尋台灣購物網站商品** (`tools.shop_search_products.search`): 搜尋台灣購物網站商品（3C、美妝保養、家電）目前售價（新台幣），回傳商品、商店、價格與確認時間。
- **列出今天降價 3% 以上或創 30 天新低的商品** (`tools.shop_list_price_drops.get`): 列出今天降價 3% 以上或創 30 天新低的商品。
- **列出收錄的商品分類** (`tools.shop_list_categories.get`): 列出收錄的商品分類。
- **台灣熱門連鎖通路** (`tools.shop_list_chain_promos.get`): 台灣熱門連鎖通路（寶雅、康是美、屈臣氏、全聯、家樂福、Costco 等）目前公開的優惠活動整理，每筆附資料來源；以官方公告為準。
- **同一商品在各連鎖通路的售價比較** (`tools.shop_compare_chain_prices.get`): 同一商品在各連鎖通路的售價比較（輸入商品關鍵字，例如：舒酸定）。
- **由每日記錄售價計算的紀錄期間最低價、原價折扣與各分類最低價商品** (`tools.shop_list_lowest_prices.get`): 由每日記錄售價計算的紀錄期間最低價、原價折扣與各分類最低價商品。
