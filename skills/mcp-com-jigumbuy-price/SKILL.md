# 지금사 (jigumbuy.com) Price

Korean PC parts prices with 90-day history, change lookup, 3D build and compatibility check.

Hosted MCP server `https://jigumbuy.com/mcp`, listed in the official MCP registry as `com.jigumbuy/price`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **search_products** (`shopping.price_search_products.search`): 지금사에 등록된 한국 PC 부품·IT 제품을 이름·모델로 검색하고 관측 날짜가 있는 확인 가격을 반환합니다. 제품을 처음 찾을 때 씁니다.
- **what_changed_since** (`shopping.price_what_changed_since.get`): 지정한 날짜(KST) 이후 확인가가 실제로 바뀐 제품을 변동률 순으로 반환합니다. "이번 주 뭐가 내렸어?", "지난주 대비 뭐가 올랐어?" 같은 변화 질문에 씁니다. 첫 관측가와 마지막 관측가를 비교하며 관측 횟수를 함께 줍니다.
