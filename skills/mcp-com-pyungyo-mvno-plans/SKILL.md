# 평생요금제닷컴 알뜰폰 요금제 (Korea MVNO plans)

Korean MVNO(알뜰폰) plans checked 5x daily on carriers' official sites: search, cheapest, price history

Hosted MCP server `https://pyungyo.com/mcp`, listed in the official MCP registry as `com.pyungyo/mvno-plans`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **알뜰폰 요금제 검색 (한국어 그대로)** (`shopping.mvno_plans_search.search`): Search Korean MVNO (알뜰폰) mobile plans in plain Korean. 한국어 질문을 그대로 넣으면 조건(데이터 GB·월 요금 상한·통신망·5G·통화 무제한·부가통화·유심 무료·테더링·결합·데이터 쉐어링·조건 없음·통신사·평생/기간/선착순)을 읽어 통신사 공식 홈페이지 기준 요금제를 찾고, 같은 조건의 기간할인 요금제(할인 종료 후 인상 요금 및 24개월 총액) 비교도 함께 돌려줍니다. 결과의 id 로 fetch 를 부르면 세부 조건·가격 기록이 나옵니다. 예: "KT망 10GB 1만원 이하", "월 1만원 이하 데이터 많은 거", "데이터 무제한 5G", "유심 무료 통화 무제한", "선착순 한정 요금제".
- **알뜰폰 요금제 조건 검색** (`shopping.mvno_plans_search_plans.search`): 조건을 칸으로 정해 알뜰폰 요금제를 찾습니다(통신사 공식 홈페이지 기준, 하루 5번 확인). 기본은 평생 할인·정가 요금제, 월 요금 낮은 순(sort=data 이면 데이터 많은 순, sort=total24 이면 24개월 총액 낮은 순). 결과마다 원문 근거·확인 시각·공식 주소·지금 요금 시작일과 같은 조건 기간할인 비교(periodComparison)가 붙습니다.
- **데이터 구간별 최저 평생요금제 vs 기간할인 비교** (`shopping.mvno_plans_cheapest_by_data.get`): 데이터 1·5·10·15·30·70·100GB 이상 구간마다 지금 가장 싼 평생 할인·정가 요금제와 기간 할인 요금제(할인 종료 후 요금·24개월 총액)를 비교합니다. "알뜰폰 최저가·추천" 질문에 먼저 쓰세요. 통신망·5G·통화 무제한·소진 후 속도·유심 무료로 좁힐 수 있습니다.
- **알뜰폰 요금 통계 (기간 할인 인상액·망별·조건별)** (`shopping.mvno_plans_market_stats.get`): 알뜰폰 전체 통계: 평생요금제·기간 할인·선착순 한정 개수, 기간 할인이 끝난 뒤 월 요금 인상액 중앙값·최대값·할인 개월 수, 통신망별(SKT·KT·LG U+) 최저가·중앙값, 유심 무료·테더링·결합·조건 없음 요금제 수. "기간 할인 끝나면 얼마 올라?", "0원 요금제 함정", "망별 평균 요금" 질문에 씁니다.
- **최근 요금이 바뀐 요금제** (`shopping.mvno_plans_recent_price_changes.get`): 최근 N일(기본 7, 최대 60) 동안 월 요금이 오르거나 내린 요금제와 바뀐 날짜·이전·이후 요금. 매일 공식 홈페이지 기록을 비교한 값입니다.
- **알뜰폰 통신사 목록** (`shopping.mvno_plans_list_carriers.get`): 알뜰폰 통신사별 요금제 개수·통신망·가장 싼 평생요금제·고객센터 전화(유료/무료)·유심 안내(통신사 원문).
