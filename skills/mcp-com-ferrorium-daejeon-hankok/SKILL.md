# 한콕 Hankok

Korea local guide: restaurants, cafes, hair and nail salons with hours, prices and Naver booking.

Hosted MCP server `https://daejeon.ferrorium.com/mcp`, listed in the official MCP registry as `com.ferrorium.daejeon/hankok`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **대전 동네와 업종 목록** (`tools.hankok_list_areas.get`): 대전 동네·업종·상황(태그)과 동네별 가게 수. list_places 에 넣을 area 값을 여기서 고른다. 다른 지역은 search_places 나 list_region_places 를 바로 쓴다.
- **대전 동네 가게 목록** (`tools.hankok_list_places.get`): 대전 한 동네의 한 업종 가게 목록(가까운 순, 사진 있는 곳 먼저). 줄마다 주소·예약·영업시간·가격대·주차·쿠폰. tag 를 주면 그 상황(늦게까지·주차·만원 이하 등)만.
- **가게 검색** (`tools.hankok_search_places.search`): 전국 가게를 지역과 업종, 메뉴, 시술, 가게 이름으로 찾는다. 시군구와 동, 역 이름, 홍대나 서면처럼 부르는 이름을 알아듣는다. 지역과 업종을 함께 주면 그 지역에서 방문자 리뷰가 많은 순으로 준다. 예: '홍대 카페', '부산 서면 네일', '해운대 국밥집', '서울역 맛집', '제주 애월 카페', '성심당'. 지역을 빼면 대전 가게부터 찾으니 지역을 함께 준다.
- **주변 가게** (`tools.hankok_places_near.get`): 전국 어디든 좌표 주변 가게(가까운 순, 최대 10km). 사용자의 현재 위치나 역·건물 좌표로 찾을 때.
- **대전 행사와 착한가격업소** (`tools.hankok_events_and_deals.get`): 대전 축제·공연·전시 일정(kind=events) 또는 착한가격업소 — 만원 점심·저렴한 미용실(kind=deals).
