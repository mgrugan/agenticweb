# ParikshaIndex

Indian government exams and jobs from official notices: dates, results, admit cards, answer keys

Hosted MCP server `https://parikshaindex.com/mcp`, listed in the official MCP registry as `com.parikshaindex/parikshaindex`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search exams and jobs** (`tools.parikshaindex_search_exams.search`): Search ParikshaIndex's index of Indian government exams, recruiting bodies, state and qualification job lists and official notices. Use it when the user asks about a government exam or job (dates, result, admit card, answer key, cut-off, syllabus, vacancies, eligibility) or which jobs are open for a qualification or state. Query in English, e.g. 'ssc gd answer key 2026', 'rrb ntpc', 'bihar govt jobs', '12th pass'; stage words and a year narrow it. Returns up to 10 matches, best first, each with its ParikshaIndex page; exams also carry a `slug` for get_exam. Read-only, no side effects. Limitati
