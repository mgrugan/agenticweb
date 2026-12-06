# 밸류업 (Value-Up) — 국내 상장·미국 상장 기업 재무 데이터

Korea listed & US listed: DART/SEC financials, filings, ownership, audit, PER/PBR, dividends

Hosted MCP server `https://value-up.app/mcp`, listed in the official MCP registry as `app.value-up/valueup`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **기업 검색** (`tools.valueup_search_company.search`): 회사명·약칭·종목코드로 기업을 찾아 DART 고유번호(corp_code)와 종목코드(stock_code)를 돌려줍니다.
- **종목 스크리너** (`tools.valueup_screen_stocks.get`): PER·PBR·업종 조건으로 상장 종목을 시가총액 순으로 걸러 냅니다 (최대 20개, 현재가 기준).
- **국내 시장 요약** (`tools.valueup_get_market_overview.get`): 코스피·코스닥 지수, 오늘의 시장 요약 문장, 업종 등락, 국고채 금리, 시장 PER·PBR·배당수익률, 시장 온도를 한 번에 돌려줍니다 (KRX 전일 기준, 밸류업 터미널 자료).
- **미국 기업 검색** (`tools.valueup_us_search_company.search`): 미국 상장사를 티커·영문명·한글명으로 찾습니다 (SEC 등록 1만여 곳, 시가총액 큰 순).
