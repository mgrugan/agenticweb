# 커플피클 커플 허브 (Couple Pickle)

Korean couple hub: shared calendar + AI briefing, saved date spots, date-course planning, D-day.

Hosted MCP server `https://couplepickle.com/mcp`, listed in the official MCP registry as `com.couplepickle/hub`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **로그인·연결 상태 확인** (`tools.hub_auth_status.get`): 현재 커플 토큰 계정의 로그인 여부와 피클 연결 동의 여부를 확인한다. 카카오 계정 정보는 절대 반환하지 않는다.
