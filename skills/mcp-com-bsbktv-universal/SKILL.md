# BSBKTV UNIVERSAL

Explore Korean literary, travel, culture and creator services with read-only discovery tools.

Hosted MCP server `https://bsbktv-universal.joseonghwun.workers.dev/mcp`, listed in the official MCP registry as `com.bsbktv/universal`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **list_services** (`travel.universal_list_services.get`): Discover BSBKTV services by topic or name. Use when asked what services exist, where to find a virtual tour, author website, gallery, creator content, or independent blog analysis. BSBKTV 서비스 추천·분야별 목록·공개 링크 탐색. Returns descriptions, categories and public URLs; private URLs are owner-only.
- **get_service** (`travel.universal_get_service.get`): Get the description, access status and public website for one known service ID (e.g. tour, book, author, yuvelyan). 특정 서비스의 소개와 방문 주소를 요청할 때 사용합니다. Private URLs are not included for public clients.
- **search_bookfair** (`travel.universal_search_bookfair.search`): Search Book-Itda (책잇다) public books, author booths, public exhibitions and library entry links. 작가·책·장르·전시·공용서재 검색. KAI-published books are routed to search_publisher_books; Ilhyeon host shelf titles to get_author_sections. Results include provenance and dated metadata; never full text, private previews, or purchase availability.
- **search_busan_tour** (`travel.universal_search_busan_tour.search`): Search DDALKAK TOUR (딸깍투어), Busan virtual tourism map, for destinations and experiences across 16 districts. Use for 부산 가볼 만한 곳, 해운대구·청사포·광안리·감천문화마을 등 지도 검색, virtual sightseeing. Returns matching place names, district, scene ID and district map URL. Not real-time hours, navigation, tickets or bookings.
- **get_haemungi_sections** (`travel.universal_get_haemungi_sections.get`): Find Haemungi (헤뭉이) character videos, web content, card news, daily stories, goods and creator sections with direct public links. 헤뭉이 영상·카드뉴스·캐릭터 소개·굿즈 위치를 찾을 때 사용합니다.
- **get_author_sections** (`travel.universal_get_author_sections.get`): Find public Ilhyeon Jo Seong Hwun portfolio sections and searchable published books, creative projects, research/resource guides, author and partner directory records, with source and access notes. No private data or unlicensed full text.
