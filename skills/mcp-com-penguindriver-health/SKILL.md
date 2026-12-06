# 台灣健康資訊

台灣健康資訊：篩檢、慢性病與飲食等健康資訊整理。台灣繁體中文 MCP 工具。

Hosted MCP server `https://health.penguindriver.com/mcp`, listed in the official MCP registry as `com.penguindriver/health`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **台灣線上** (`tools.health_get_counseling_guide.get`): 台灣線上（通訊）心理諮商的合法條件、18 歲限制、15–45 歲免費 3 次心理諮商方案、預約步驟與 1925 等危機專線。
- **台灣核准的 GLP-1 減重藥** (`tools.health_get_glp1_side_effects.get`): 台灣核准的 GLP-1 減重藥（猛健樂 tirzepatide、週纖達 semaglutide、善纖達 liraglutide）副作用發生率、嚴重警訊、何時就醫、食藥署提醒。不提供劑量建議。
- **查詢台灣食藥署公告的藥品回收** (`tools.health_get_drug_recalls.get`): 查詢台灣食藥署公告的藥品回收（品名、批號、回收分級、原因）。使用者問「這個藥有沒有被回收」時使用。
- **查詢台灣食藥署公布的違規食品廣告** (`tools.health_get_food_ad_violations.get`): 查詢台灣食藥署公布的違規食品廣告（誇大療效等）。使用者問「這個保健食品廣告合法嗎」時使用。
