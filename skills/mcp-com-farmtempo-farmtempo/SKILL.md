# FarmTempo

Korean produce wholesale reference prices, buy-or-wait signals and deal price checks with sources.

Hosted MCP server `https://app.farmtempo.com/mcp/public/`, listed in the official MCP registry as `com.farmtempo/farmtempo`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **구매 요청 찾기 (Search buy requests)** (`shopping.farmtempo_mkt_search_rfqs.search`): OPEN RFQ 목록. farm_id 지정 시 그 농가 조건 적합(품목×권역) = 입찰함(폴링).
- **판매 품목 찾기 (Search listings)** (`shopping.farmtempo_mkt_search_listings.search`): 공개 필드만 반환(상호·시군구·품목·규격·등급·출하기간·희망가). 연락처 없음. 단가 KRW. deliverable_to 에 구매자 시군구(코드 5자리 또는 '경기 구리시')를 주면 그 지역까지 배송 가능한 건만 남기고, 각 건에 delivery 객체를 중첩한다 — status/예상 직선거리(킬로미터·직선)/운임 범위(대한민국 원)/인도원가. 미신고 공급자는 배제하지 않고 '배송 협의'로 함께 남는다. deliverable_to 를 주지 않으면 응답은 종전과 동일하다(스키마 무변경).
- **시세 목록 (Market item list)** (`shopping.farmtempo_market_list_items.get`): 전품목 시세 목록. 등급·표기명·최근 시세·전일비·평년비. A등급=검증된 예측 계열(예측 제공), B등급=시세 상세, C등급=시세 조회. 단가는 KAMIS 도매·상품 정규화가(원/단위, KRW). 반입량 미포함(이번 범위).
- **참여 역할 안내 (Participation roles)** (`shopping.farmtempo_onboard_roles.get`): [B2AI] 팜템포 참여 역할 목록과 각 역할의 개설 상태. `CLOSED` 역할은 응답에 포함되지 않는다(가입 경로가 없다). `WAITLIST` 는 대기 등록만 가능하며 아직 거래가 열리지 않은 상태다.
- **참여 현황 (Participation stats)** (`shopping.farmtempo_onboard_stats.get`): [B2AI] 참여 현황 공개 집계 — 역할별·시군구별 **실제 건수만**. ⛔ 개인 식별 정보(상호·연락처·정확 좌표)는 어떤 필드로도 나가지 않는다. 숫자가 0인 구간도 0으로 그대로 돌려준다(보정·반올림 없음).
