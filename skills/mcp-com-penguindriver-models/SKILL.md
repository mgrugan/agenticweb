# AI 模型下架與替代日程

OpenAI、Claude、Gemini 模型下架日、剩餘天數與官方建議替代，可檢查程式碼裡的模型。每筆附官方來源。

Hosted MCP server `https://models.penguindriver.com/mcp`, listed in the official MCP registry as `com.penguindriver/models`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **列出 OpenAI、Anthropic** (`tools.models_list_ai_models.get`): 列出 OpenAI、Anthropic（Claude）、Google（Gemini）模型與 API 功能的淘汰狀態、下架日與官方建議替代；可依公司、狀態、類型篩選。
- **列出幾天內將下架的 AI 模型** (`tools.models_upcoming_ai_model_shutdowns.get`): 列出幾天內將下架的 AI 模型（預設 90 天），依下架日排序。
- **依月份列出模型下架日** (`tools.models_ai_model_shutdown_calendar.get`): 依月份列出模型下架日。
- **貼上程式碼、設定檔或模型 ID 清單** (`tools.models_check_code_for_deprecated_mo.get`): 貼上程式碼、設定檔或模型 ID 清單，找出已下架或即將下架的模型（最多 10 個）。
