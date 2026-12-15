# 곰방합 자격증 문제은행

Korean certification exam practice: one question at a time, then grading and explanation.

Hosted MCP server `https://www.gombang.com/api/mcp`, listed in the official MCP registry as `com.gombang/question-bank`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **시험·과목 목록** (`tools.question_bank_list_exams.get`): 곰방합에서 풀 수 있는 한국 자격시험과 과목 목록을 돌려준다. 각 과목의 slug와 주제 번호는 get_practice_question에 쓴다.
