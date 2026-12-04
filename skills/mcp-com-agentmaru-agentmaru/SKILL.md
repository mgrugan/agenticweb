# AgentMaru · Korean data and research

Korean export estimates, HARPEX updates and official FX/CPI/GDP data with dates and sources.

Hosted MCP server `https://agentmaru.com/mcp`, listed in the official MCP registry as `com.agentmaru/agentmaru`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **HARPEX 지난 선형·기준일로 새 발표 비교** (`data.agentmaru_check_harpex_update.get`): 공식 공개 표를 읽어 선택한 teu(1~4개, 기본 1700/2500)의 최신 US$ 금액과 since(YYYY-MM-DD) 대비 차이를 반환합니다. 첫 호출에서 since를 생략하면 직전 공개 날짜와 비교합니다. 다음 실제 업무 때 nextCheck.arguments를 보관해 사용하세요. /day는 미확인, HARPEX Index와 선형 금액은 별개입니다. no_new_period는 같은 날짜 값의 불변을 증명하지 않습니다. 원문 실패·기준일 부재는 변화 없음으로 처리하지 않습니다. 공개 표에 남은 기간만 지원하며 최대 5분 캐시와 조회 시각을 표시합니다. 가입·예약·개인 작업 저장은 하지 않습니다.
- **목적에 맞는 작업 찾기** (`data.agentmaru_find_tasks.search`): Find a supported task: US CPI, ECB exchange rates, annual GDP, HARPEX container charter rates, Korean company export estimates (current KED PER candidates only). 한국어·영어로 관련 후보를 찾습니다. capabilities[].nextCall은 도구와 입력 예시입니다. 문장의 국가·기간·통화·선형을 자동 적용하지 않습니다. 직접 실행과 원문 조사 안내를 구분하고 한시 공개·자료 범위를 확인하세요.
- **사이트 검색·원문 조사 경로** (`data.agentmaru_search_sites.search`): 사이트명·짧은 핵심어로 등록 출처를 검색합니다. Drewry/WCI·HARPEX·미국 재무부는 한국어·영어 문장 안의 기관명·지표명도 인식합니다. 기본 view:research는 첫 3개 결과의 원문 표 주소·단위·날짜 위치·주의점을 반환합니다. 미국 재무부는 명시 월(YYYY-MM/한국어 연월)·지난달·명목/실질 par·명시 만기를 좁게 해석해 request와 읽기 경로를 제공합니다. request.status:unresolved면 현재월/기본만기로 대신하지 말고 미해결 조건을 확인하세요. accessReview.scope:route-template은 생성 URL을 직접 검증했다는 뜻이 아닙니다. nextAction:read_original이면 에이전트의 웹/브라우저로 읽고 check_access는 get_access_plan으로 조건을 확인하세요. view:catalog는 소개 목록만 제공합니다. 삼성전자·SK하이닉스의 회사명/코드도 지원합니다. no_matches면 recovery.nextCalls를 참고하세요. 원문 수치를 조회하거나 과제 완료를 보장하는 도구가 아닙니다.
- **분야 목록** (`data.agentmaru_list_categories.get`): 금융·투자, 가격·시세·지표, 보험 등 전체 분야와 실제 등록 사이트 수를 조회합니다.
