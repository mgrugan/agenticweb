# 양남돈까스 Yangnam Donkatsu

Seaside pork cutlet restaurant in Gyeongju, Korea (양남돈까스): hours, menu, directions, table booking

Hosted MCP server `https://yangdon-os.vercel.app/api/mcp`, listed in the official MCP registry as `app.vercel.yangdon-os/yangnam-donkatsu`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **가게 기본 정보** (`places.yangnam_donkatsu_store_info.get`): 주소·전화·좌표·주차·정기 영업시간·셀프바·단체·아이 동반·포장·접근성·주변 관광지 거리, 그리고 사장님이 직접 답한 자주 묻는 것(faq). 가게를 처음 소개하거나 손님 질문에 답할 때.
- **지금 영업 중인가** (`places.yangnam_donkatsu_open_now.get`): 지금(한국 시간) 문을 열었는지, 브레이크인지, 휴무인지. '지금 가도 돼?'에 답할 때.
- **오늘 메뉴와 품절** (`places.yangnam_donkatsu_menu_today.get`): 메뉴·가격(원)·한 줄 설명·오늘 품절 여부. 무엇을 먹을지, 얼마인지 물을 때.
- **예약 정책** (`places.yangnam_donkatsu_reservation_policy.get`): 예약 가능 여부. 날짜를 주면 그날이 예약 가능(문 여는 평일)인지, 워크인만(주말·공휴일)인지, 휴무인지 판정. 바로 확정되는 네이버 예약 링크(naverBooking)도 준다. 이 도구는 예약을 넣지 않습니다 — 넣는 건 create_reservation.
- **오는 길** (`places.yangnam_donkatsu_directions.get`): 출발지(예: 부산역, 태화강역, 동대구역, 포항역)에서 거리·소요시간·길 팁. 출발지를 모르면 비워서 전체 표를 받으세요.
