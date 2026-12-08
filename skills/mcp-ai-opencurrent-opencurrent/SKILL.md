# OpenCurrent

Dated, step-by-step AI workflows and agent setups your agent can search and follow (Korean).

Hosted MCP server `https://opencurrent.ai/mcp`, listed in the official MCP registry as `ai.opencurrent/opencurrent`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **워크플로 찾기** (`search.opencurrent_search_workflows.search`): 사용자의 작업을 시작하기 전에, 사람들이 검증한 AI 활용 방법이 있는지 찾을 때 사용. 상황을 문장이나 키워드로 넣으면(한국어 가능) 맞는 워크플로를 관련도순으로 반환. 각 결과의 status로 얼마나 믿을지 판단할 것. 단계 전체는 get_workflow로 받을 것.
- **워크플로 훑어보기** (`search.opencurrent_list_workflows.get`): 검색어 없이 용도·주제·도구·상태·점수로 워크플로 목록을 훑을 때 사용(예: 'Claude Code를 쓰는 검증된 워크플로를 점수순으로'). 축별 개수(facets)도 함께 와서 어떤 조건으로 더 좁힐지 선택 가능. 결과가 많으면 nextCursor로 이어 받을 것.
- **하려는 일별 묶음 보기** (`search.opencurrent_list_goals.get`): 사용자가 하려는 일에 맞는 방법을 고를 때 먼저 사용. 묶음은 하려는 일 여섯(개발·리서치·학습·글쓰기·데이터 분석·업무 자동화·기획·디자인) 가운데 글이 있는 것, 묶음마다 이름(title)과 그 안의 워크플로가 인기순으로 옴(근거 있는 점수 → 쓰인 횟수 → 최근). 워크플로마다 근거 한 줄(proof)이 있어 본문을 받기 전에 고를 수 있음. 고른 것은 get_workflow로 받을 것.
- **최신 소식 보기** (`search.opencurrent_list_signals.get`): 최근 AI 모델·도구·기법 소식과 그 소식 때문에 다시 확인해야 할 워크플로를 받을 때 사용. 워크플로를 따라 하기 전에 그사이 바뀐 점이 있는지 볼 때 유용.
- **모델·도구·뉴스 정리 찾기** (`search.opencurrent_search_catalog.search`): 모델의 능력·가격·컨텍스트 길이·출시일, AI 도구·에이전트의 기능과 쓰는 법, 기간별 AI 뉴스 정리를 찾을 때 사용. OpenCurrent 운영자가 공식 문서로 확인한 큐레이션 정보. 이름(예: 'Claude Sonnet 5.5', 'Cursor')이나 상황으로 찾고, 전체 내용은 get_card로 받을 것.
