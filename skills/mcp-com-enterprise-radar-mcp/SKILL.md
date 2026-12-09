# AI企業雷達

台灣公司與商號登記唯讀查詢：統編查公司、名稱搜尋、新成立與解散、全台統計、上市櫃行情。免費免註冊。

Hosted MCP server `https://www.enterprise-radar.com/mcp`, listed in the official MCP registry as `com.enterprise-radar/mcp`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **近期官方公司事件** (`tools.mcp_list_recent_company_events.get`): 列出近幾天官方公布的公司事件：新成立、解散（含廢止）、停業，可指定縣市與天數（最多 14 天）。只列公司，不含商號；官方公布後才收錄，通常有 1～2 天延遲。停業事件的日期是官方公布日，不是停業開始日。
- **全台公司與商號統計** (`tools.mcp_get_registry_stats.get`): 回傳全台營業中營業人的統計：總數、組織別、各縣市、最多營業人登記的行業、公司資本額分布、各月設立（僅現在仍營業中）。資料來自財政部稅籍營業中檔，附資料日期與限制。
- **資本額排行** (`tools.mcp_top_companies_by_capital.get`): 依稅籍登記資本額由大到小列出公司與分公司前 N 名（最多 50）。資本額是稅籍登記的數字，不代表公司規模或財務狀況。
