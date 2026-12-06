# Korea Data (데이터와통찰)

AI가 한국 공공데이터를 조회합니다: 조달·국방조달·상권·부동산·땅·공시지가·기업·공시·수출입·창업지원

Hosted MCP server `https://datawatongchal.com/mcp`, listed in the official MCP registry as `com.datawatongchal/korea-data`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **나라장터 입찰공고 찾기** (`data.korea_data_g2b_search_notices.search`): 나라장터 입찰공고: 공고 수·월별·업무구분·추정가격 중앙값·많이 낸 기관 요약과 공고 목록(마감 시각).
- **나라장터 낙찰 통계** (`data.korea_data_g2b_award_stats.get`): 나라장터 낙찰: 낙찰률 중앙값·분포, 참가 업체 수, 자주 낙찰받는 업체, 기관별. 투찰가 근거·경쟁 강도·경쟁사 분석에.
- **나라장터 발주계획** (`data.korea_data_g2b_order_plans.get`): 나라장터 발주계획: 기관들이 앞으로 낼 사업(발주 예정 월·금액·계약 방법). 공고 전에 미리 알고 준비할 때.
- **나라장터 사전규격** (`data.korea_data_g2b_prespecs.get`): 나라장터 사전규격: 공고 전에 공개된 규격(배정예산·의견 마감·SW사업 여부·규격서 링크). 곧 나올 공고를 미리 볼 때.
- **나라장터 계약** (`data.korea_data_g2b_contracts.get`): 나라장터 계약: 계약 금액·방법·기간·계약 업체(지분)·수요기관. 업체 실적, 기관별 계약 규모, 정보화사업 계약.
- **나라장터 그룹별 집계** (`data.korea_data_g2b_breakdown.get`): 그룹별 건수·금액 합계를 한 번에(그래프·분포·추이용). 예: 공고를 월×업무구분으로, 분야별 계약 금액. 목록 도구를 나눠 부르지 말고 이것을.
