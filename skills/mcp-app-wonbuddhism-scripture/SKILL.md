# 원불교 교서

원불교 교서 15책 4,969절 원문을 좌표·출처와 함께 찾아 읽는다. 성가 201곡, 원불교대사전 4,523항목, 개념 관계망 포함. 정본은 hub.won.or.kr.

Hosted MCP server `https://scripture.wonbuddhism.app/api/mcp`, listed in the official MCP registry as `app.wonbuddhism/scripture`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **교서 목록** (`tools.scripture_list_books.get`): 원불교 교서 15책의 목록과 절 수. 어떤 책이 있는지 모를 때 먼저 부른다.
- **경전 원문 검색** (`tools.scripture_search_scripture.search`): 경전 원문 전문 검색. 띄어쓰기를 무시한 부분 문자열 일치라 '상시일기'와 '상시 일기'가 같은 결과를 준다. 글자가 겹치지 않는 뜻 검색은 안 된다 — 실제 본문에 나오는 말로 찾을 것. '전망품 12'처럼 품·편 이름에 절 번호를 붙여 적으면 그 절이 맨 앞에 온다. 인용하려면 결과의 id로 get_passage를 불러 원문 전체를 확인한다.
- **성가 검색** (`tools.scripture_search_sungga.search`): 원불교 성가 201곡을 제목·가사로 검색. 숫자만 주면 그 번호의 곡을 찾는다(가사 검색이 아니라 곡 번호).
