# 대문 DAEMUN

Korea portal for AI agents: weather, air, holidays, pharmacies, ER beds, drugs, site AI rules

Hosted MCP server `https://daemun.elab-studio.com/mcp`, listed in the official MCP registry as `com.elab-studio.daemun/daemun`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **지금 한국** (`travel.daemun_korea_now.get`): 한국의 지금 날짜와 시각(KST), 공휴일 여부와 다음 공휴일, 날씨, 미세먼지, 기상특보, 원화 환율을 한 번에 요약해요. 한국 관련 일을 시작할 때 먼저 부르면 좋아요.
- **날씨** (`travel.daemun_weather.get`): 기상청 자료로 지금 날씨(실황), 날짜별 최저 최고 기온과 강수확률(단기예보, 약 4일), 그 뒤 10일까지(중기예보), 자외선지수와 대기정체지수(생활기상지수, 가까운 시군구 기준)를 줘요. 도시, 구, 군, 읍, 면, 동 이름(예: 해운대구, 애월읍)이나 위도, 경도로 물어요.
- **미세먼지** (`travel.daemun_air_quality.get`): 에어코리아의 시도별 미세먼지, 초미세먼지 예보 등급과 측정소별 실시간 값을 그대로 줘요.
- **기상특보** (`travel.daemun_weather_alerts.get`): 기상청이 발표한 지금 발효 중인 기상특보, 예비특보, 최근 3일 특보 발표 목록을 줘요.
- **공휴일** (`travel.daemun_holidays.get`): 한국천문연구원 특일 정보로 연도별 공휴일(대체공휴일 포함), 주말을 붙인 연휴 묶음, 다가오는 공휴일을 줘요. name으로 다음 설, 추석 같은 연휴를 바로 찾아요.
- **환율** (`travel.daemun_exchange_rates.get`): 유럽중앙은행 기준환율을 원화로 바꾼 참고 환율(달러, 엔, 유로, 위안 등)을 줘요. 은행 매매기준율과 다르니 송금이나 환전 금액으로 쓰지 마세요.
