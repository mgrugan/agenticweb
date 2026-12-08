# OptionTech — Korean car trims & options

Korean new-car trim prices and options from official price lists, with as-of dates and sources.

Hosted MCP server `https://op2tech.com/api/mcp`, listed in the official MCP registry as `com.op2tech/korea-car-options`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **차종 찾기** (`shopping.korea_car_options_search_cars.search`): 이름·별칭·제조사로 국내 판매 차종을 찾는다. 다른 도구의 car 인자에 쓸 slug 를 준다.
- **옵션 이름 풀기** (`shopping.korea_car_options_find_option.search`): 제조사마다 다르게 부르는 옵션 이름을 하나의 정규 개념으로 푼다(예: 현대 「2열 파워 윈도우」 = 기아 「뒷좌석 파워 윈도우」).
