# 대전한콕 Daejeon Hankok

Daejeon and all-Korea guide: restaurants, cafes, hair and nail salons with Naver booking links.

Hosted MCP server `https://daejeon.ferrorium.com/mcp`, listed in the official MCP registry as `com.ferrorium.daejeon/hankok`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **list_areas** (`tools.hankok_list_areas.get`): 대전한콕이 다루는 대전 동네·업종·상황(태그)과 동네별 가게 수. 다른 도구의 area·category·tag 값을 여기서 고른다. 대전 밖 지역 목록은 list_region_places.
- **list_places** (`tools.hankok_list_places.get`): 대전 한 동네의 한 업종 가게 목록(가까운 순, 사진 있는 곳 먼저). 줄마다 주소·예약·영업시간·가격대·주차·쿠폰. tag 를 주면 그 상황(늦게까지·주차·만원 이하 등)만.
- **search_places** (`tools.hankok_search_places.search`): 가게 이름·메뉴·시술·세부 업종·주소로 찾는다. 대전이 먼저고 대전에 없으면 전국 매장에서 이름·동네로 찾는다. 예: '제이라벨헤어', '마라탕', '둔산동 미용실', '유성 맛집', '성수동 카페'.
- **places_near** (`tools.hankok_places_near.get`): 좌표 주변 가게(가까운 순, 최대 10km). 사용자의 현재 위치나 역·건물 좌표로 찾을 때.
- **events_and_deals** (`tools.hankok_events_and_deals.get`): 대전 축제·공연·전시 일정(kind=events) 또는 착한가격업소 — 만원 점심·저렴한 미용실(kind=deals).
