# CivExam: French civic exam practice

Free practice questions, answer checks and a readiness test for France's examen civique.

Hosted MCP server `https://civexam.com/mcp`, listed in the official MCP registry as `com.civexam/french-civic-exam`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Exam format and themes** (`tools.french_civic_exam_get_exam_info.get`): Format of the civic exam (number of questions, pass mark, time limit), its themes with how many free practice questions each has, and the official information site.
- **Practice questions** (`tools.french_civic_exam_get_practice_questions.get`): Random multiple-choice practice questions, optionally from one theme. Correct answers and explanations are left out unless include_answers is true.
- **Search questions** (`tools.french_civic_exam_search_questions.search`): Find practice questions about a topic (e.g. "laïcité", "Bastille", "vote") with their answers and explanations, to study it.
- **Readiness quiz** (`tools.french_civic_exam_get_readiness_quiz.get`): A quick readiness check: the same number of random questions from each theme (10 for the French exam), without the answers.
