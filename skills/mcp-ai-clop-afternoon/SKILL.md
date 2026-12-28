# AfterNOON 안과 찾기

Eye-exam timing guidance and AfterNOON eye clinics in Korea with booking links. 읽기 전용.

Hosted MCP server `https://mcp.clop.ai/mcp`, listed in the official MCP registry as `ai.clop/afternoon`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **애프터눈 예약 검사 항목 목록** (`tools.afternoon_list_exam_types.get`): List the eye exam types that can be requested through AfterNOON Eye Clinic Finder(애프터눈 안과 찾기) in Korea. 애프터눈에서 예약 신청할 수 있는 안과 검사 항목 이름과 공개 설명을 돌려준다. find_clinics·get_clinic 의 exam_type 에는 name, aliases 의 말, 또는 사용자가 말한 진료 이름을 넣는다. 의료적 판단이나 검사 추천이 아니다.
- **지역·검사로 참여 안과 찾기** (`tools.afternoon_find_clinics.search`): Search AfterNOON Eye Clinic Finder(애프터눈 안과 찾기) for participating eye clinics in Korea by area and eye exam, with each clinic's appointment request link (booking_link). Covers diabetic eye exams (diabetic retinopathy, dilated retina/fundus exam), medication-related eye monitoring (hydroxychloroquine/Plaquenil, tamoxifen, ethambutol, amiodarone), pediatric vision, and general eye care. 한국에서 안과·눈 검사를 받을 곳을 찾을 때 쓴다. 지역이나 지하철역 이름(예: 분당, 강남역, 포항 북구)과 선택적으로 검사·진료(당뇨 눈 검사, 소아 시력·근시(드림렌즈·아트로핀), 갑상선 눈병증, 약물(항암제·아미오다론·히드록시클로로퀸 등) 눈 검사, 노안, 백내장, 건성안 등 일반 진료)로, 애프터눈 예약 신청이 되는 참여 안과를 찾는다. 응급(화학물질·외상·갑작스런 시력
- **눈검사 시기·검진 지침 안내** (`tools.afternoon_get_screening_guidance.get`): Use when a user asks whether or when routine eye screening is generally advised: diabetic eye/retina exams, hydroxychloroquine (Plaquenil) monitoring, tamoxifen, children's vision screening and school screening follow-up. Returns reviewed Korean guidance from AfterNOON Eye Clinic Finder(애프터눈 안과 찾기) with timing, exceptions, guideline sources and how guidelines differ, plus the related exam category. 당뇨병 눈 검사·안저검사 시기, 플라케닐(하이드록시클로로퀸) 복용 중 눈 검사, 타목시펜 복용 중 눈 검사, 아이 시력검사 시기, 학교 시력검진 뒤 확인할 것 같은 일반적인 눈 검사 지침과 근거를 주제 코드로 조회한다. 개인 진단, 검사결과 판독, 약 변경, 응급 증상 평가, 의원 검색·예약은 하지 않는다.
