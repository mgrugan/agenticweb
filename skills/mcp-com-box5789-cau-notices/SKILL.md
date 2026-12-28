# 중앙대학교 공지 모음

중앙대학교 본교·단과대학·학과 공지를 검색하고 마감 임박 공지를 조회하는 읽기 전용 MCP 서버

Hosted MCP server `https://notice.box5789.com/mcp`, listed in the official MCP registry as `com.box5789/cau-notices`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **공지 검색** (`tools.cau_notices_search_notices.search`): 대학 공지를 키워드·분류·단과대학/학과로 검색합니다. university를 지정하지 않으면 중앙대학교입니다. 읽기 전용입니다.
- **마감 임박 공지** (`tools.cau_notices_expiring_soon.get`): 마감이 임박한 공지를 마감일 순으로 조회합니다. university를 지정하지 않으면 중앙대학교입니다. 읽기 전용입니다.
