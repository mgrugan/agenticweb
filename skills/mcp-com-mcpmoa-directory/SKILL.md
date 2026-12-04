# MCP모아 — 한국 MCP 디렉토리

Search 190+ Korean MCP servers with install configs and source-level security audits. Read-only.

Hosted MCP server `https://mcpmoa.com/api/mcp`, listed in the official MCP registry as `com.mcpmoa/directory`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **한국 MCP 서버 검색** (`search.directory_search_servers.search`): MCP모아에 등록된 한국 MCP 서버를 검색합니다. 검색어는 이름·설명·태그·연동 API(DART, data.go.kr, 기상청 등)에 대해 찾습니다.
- **분야 목록** (`search.directory_list_categories.get`): MCP모아 분야(공공데이터·금융·법률 등)와 분야별 서버 수, 전체 보안 점검 요약을 돌려줍니다.
- **해외 공식 MCP 한국어 안내** (`search.directory_list_global_official.get`): 노션·깃허브·피그마 등 해외 서비스가 직접 운영하는 공식 MCP의 연결 방법과 주의점을 한국어로 돌려줍니다(한국 MCP 목록과 별도).
