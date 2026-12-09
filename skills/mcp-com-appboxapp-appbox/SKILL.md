# AppBox

Set up and check AppBox apps: setup status, builds, devices, guides, tester-only test pushes.

Hosted MCP server `https://mcp.appboxapp.com/mcp`, listed in the official MCP registry as `com.appboxapp/appbox`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **요금제** (`tools.appbox_appbox_get_plans.get`): 앱박스 요금제(이름, 가격, 기간, 포함 내용)를 콘솔 구독 화면과 같은 글자로 보여 줍니다. 가격은 관리자 페이지에서 바뀌므로 가이드의 숫자 대신 이 값을 쓰세요. 부가세 포함 여부와 추가 크레딧 단가는 콘솔 결제 화면을 안내하세요. 특정 앱의 지금 플랜과 사용량은 appbox_get_billing 입니다. 결제, 충전, 플랜 변경은 하지 않습니다.
- **할 수 있는 일, 못 하는 일** (`tools.appbox_appbox_get_capabilities.get`): 앱박스 MCP 로 하지 않는 일(게스트 빌드 체험, 결제, 삭제 등)과 그 일을 하는 콘솔 화면, 그리고 이 연결에 권한이 없어 지금 못 하는 일을 알려 줍니다. 실고객 발송과 예약은 이 환경에서 발송 권한이 열려 있고 연결에 그 권한이 있으면 미리보기를 보여 주고 사용자가 승인한 뒤 할 수 있습니다(appbox_prepare_push, appbox_prepare_inapp). 열려 있지 않으면 하지 않는 일에, 열려 있는데 연결에 권한이 없으면 지금 못 하는 일에 나옵니다. 사용자가 MCP 로 되는지 묻거나, 도구가 없어 보이는 일을 요청받으면 문서를 추측하지 말고 이 도구로 확인하세요. 로그인하지 않은 연결이면 앱박스 계정으로 로그인했을 때 할 수 있는 일(loginRequired)을 함께 돌려주니, 그 일이 필요하면 로그인을 안내하세요.
- **앱박스 소개와 가이드 목차** (`tools.appbox_appbox_get_overview.get`): 앱박스가 무엇을 하는 서비스인지와 시작 순서, 공개 가이드의 목차(가이드 종류, 묶음, 문서 수)를 알려 줍니다. 로그인 없이 쓸 수 있습니다. 앱박스를 처음 묻는 사용자나 어떤 문서가 있는지 알아야 할 때 먼저 사용하세요.
