# Iljinlab Almanac (일진랩 날짜 정보)

Korean almanac dates: daily iljin, good days by purpose, 2027 sonless days, zodiac and samjae.

Hosted MCP server `https://mcp.iljinlab.app/mcp`, listed in the official MCP registry as `app.iljinlab/almanac`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **날짜의 일진 보기** (`tools.almanac_get_day_almanac.get`): 일진랩 날짜 정보가 한 날짜의 일진(그날의 간지)과 통서 자료를 알려 준다: 황도일·흑도일, 건제12신, 통서에서 그날 좋은 일과 피할 일, 2027년이면 손없는날 여부. 누구에게나 같은 날짜 정보이며 개인 사주는 반영하지 않는다. 이름·생년월일 같은 개인정보는 받지 않는다. "오늘 일진이 뭐야", "3월 15일은 어떤 날이야" 같은 질문에 쓴다.
- **목적에 맞는 날짜 찾기** (`tools.almanac_find_days_for_purpose.search`): 일진랩 날짜 정보가 한 달 안에서 계약, 발표, 협상, 친목 가운데 한 목적에 대해 통서 기준으로 좋은 날, 보통, 피할 날을 나누고 날짜마다 근거를 알려 준다. 일진랩 택일 규칙 가운데 통서 부분(좋은 일·피할 일, 황도·흑도, 건제12신)만 쓰며 개인 사주는 반영하지 않는다. 개인정보는 받지 않는다. "다음 달 계약하기 좋은 날 알려줘" 같은 질문에 쓴다.
- **2027년 손없는날 보기** (`tools.almanac_list_sonless_days_2027.get`): 일진랩 날짜 정보가 2027년 손없는날(이사·개업·혼인 날로 고르던 날)을 월별로 알려 준다. 토요일·일요일·공휴일 표시가 함께 나온다. 일진랩이 한국 음력표로 정리해 공개한 2027년 표를 그대로 돌려주며 다른 연도는 다루지 않는다. 개인정보는 받지 않는다.
- **2027년 띠와 삼재 보기** (`tools.almanac_get_zodiac_and_samjae.get`): 일진랩 날짜 정보가 2027년 정미년(양띠 해)의 띠가 바뀌는 날(입춘, 설날), 띠별 태어난 해 표, 2027년 삼재띠와 삼재 묶음을 알려 준다. 띠 이름을 넣으면 그 띠의 태어난 해와 2027년 삼재 여부를 알려 준다. 생년월일은 받지 않고 띠 이름만 받는다.
