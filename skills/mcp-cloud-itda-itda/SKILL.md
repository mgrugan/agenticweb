# itda (잇다)

Ask your AI about Korea: live public data, local services, and real human experts — free, no login.

Hosted MCP server `https://itda.cloud/mcp`, listed in the official MCP registry as `cloud.itda/itda`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **잇다로 할 수 있는 것 보기** (`data.itda_list_capabilities.get`): 잇다가 지금 할 수 있는 것. 처음에 부른다.
- **서비스·데이터·전문가 찾기** (`data.itda_search.search`): 검색. source='golf_teetime' 이면 골프 티타임(date·region·ad_type). source='partner' + category·service 면 그 서비스를 맡은 파트너의 소개와 인증 상태를 순위(1~4)대로 — 분류에 따라 region(시·구) 또는 대략 위치 lat·lng(반경 — 소수 둘째 자리까지만, 동네 수준이면 충분) 가 필요하다(list_capabilities 의 partner_categories). 그 외는 대한민국 서비스·데이터 카탈로그. 한 번에 최대 10건, 다음 장은 next_cursor 로.
- **상담 답 확인** (`data.itda_check_replies.get`): 상담의 새 답(after 이후). by=person 은 파트너 본인, by=ai 는 파트너의 AI 비서(사용자에게 그렇게 밝힌다). consult_id 를 비우면 내 상담 목록(최근 20건).
