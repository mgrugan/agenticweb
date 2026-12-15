# app.sallim/korea-stay

Korean lodging: 84,490 stays from 4 government permit ledgers + KTO TourAPI, honest gaps

Hosted MCP server `https://stay.sallim.app/mcp?via=official`, listed in the official MCP registry as `app.sallim/korea-stay`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **숙소 검색** (`tools.korea_stay_stay_search.search`): 조건에 맞는 국내 숙소를 찾는다. 지역(region)·종류(category)·숙소 이름(name)을 AND로 건다. **재고를 확인하지 못한 숙소를 결과에서 지우지 않는다.** availability가 unknown이면 빈방 여부를 모른다는 뜻이고, 만실이라는 뜻이 아니다. 사용자에게 그렇게 전달하라.
