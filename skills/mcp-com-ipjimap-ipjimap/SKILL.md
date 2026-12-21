# 입지맵 상권 예보 (Ipjimap)

Ipjimap(입지맵): Korean street-level commercial district facts from public data

Hosted MCP server `https://ipjimap.com/mcp`, listed in the official MCP registry as `com.ipjimap/ipjimap`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **입지맵 길 검색** (`data.ipjimap_search_road.search`): Search Korean commercial streets by road name on Ipjimap(입지맵) and get each road's quarterly facts from public data: store count, quarter-over-quarter store change (%), district type. Ipjimap scores, grades and HOT values are not included. Use the returned code with get_road. 길 이름(도로명)으로 입지맵 상권 예보를 찾습니다. 예: "동교로38길", "마포구 양화로".
- **입지맵 길 순위** (`data.ipjimap_rank_roads.get`): 입지맵 상권 예보(Ipjimap) 도구. List Korean roads on Ipjimap(입지맵) by store change last quarter (up to 10). mode: growth = largest store increase, decline = largest store decrease. Other mode values (hot, top, supply, quality, act) are score-based and are answered with the growth list. Only facts are returned (stores, change %), no scores or grades. Narrow with sido (서울, 경기, 부산 …) and sgg (마포구 …). 입지맵 길 순위 목록.
- **입지맵 지역 목록** (`data.ipjimap_list_regions.get`): 입지맵 상권 예보(Ipjimap) 도구. List the Korean provinces (sido) and districts (sgg) covered by Ipjimap(입지맵), with road counts. Pass sido to list only its districts. 자료가 있는 시도와 시군구 목록.
- **입지맵 주변 길 상권** (`data.ipjimap_nearby_roads.get`): 입지맵 상권 예보(Ipjimap) 도구. Find commercial streets near a location in Korea on Ipjimap(입지맵) and describe them: nearest road, distance, store count, quarter-over-quarter store change, district type, and the road with the most stores within the radius. No scores or grades. Pass latitude and longitude (WGS84). If the user names a place (e.g. 강남역), use its coordinates. 위치(위도·경도) 주변의 도로명 상권을 설명합니다. 예: "여기 상권 어때?"
- **입지맵 프랜차이즈 브랜드 찾기** (`data.ipjimap_search_brand.search`): 입지맵 프랜차이즈 정보(Ipjimap) 도구. Find Korean franchise brands on Ipjimap(입지맵) by name, even with typos or short names (e.g. 메가커피 → 메가엠지씨커피). Returns brand name, business type, franchisor company and franchise store count from the Korea Fair Trade Commission franchise disclosure documents (공정위 가맹사업 정보공개서), plus a link to the brand page on Ipjimap. 프랜차이즈 브랜드 이름으로 찾기. 예: "메가커피 가맹점 몇 개야?", "교촌 본사 어디야?" Keywords: 프랜차이즈, 가맹점, 가맹점 수, 창업비용, 가맹비, 가입비, 교육비, 보증금, 평균 매출, 폐점, 계약 해지, 정보공개서, 가맹본부, 본사, 브랜드 비교, franchise, franchise fee, store count, startup cost.
