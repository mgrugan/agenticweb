# IELTS Writing Practice

Recent IELTS Writing exam questions, band-scored sample answers and the band descriptors.

Hosted MCP server `https://ieltswritingpractice.app/api/mcp/ielts-writing`, listed in the official MCP registry as `app.ieltswritingpractice/ielts-writing`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Recent IELTS Writing exam questions** (`tools.ielts_writing_get_recent_ielts_writing_que.get`): Use this when someone asks which IELTS Writing questions or topics came up in recent exams or this month, or wants recent test questions to practise. Examples: "recent IELTS Writing Task 2 topics", "IELTS writing exam questions this month", "最近雅思大作文考题". The questions are the ones learners reported after their exams. By default it lists the Task 2 and Academic Task 1 questions reported in the last 28 days (up to 15, newest week first). It can also give one month, one task, or questions on a topic. For each question: the full question text, the task, the dates it was reported, and a page with re
- **IELTS Writing band descriptors** (`tools.ielts_writing_get_ielts_writing_band_descr.get`): Use this when someone asks what an IELTS Writing band score means or how IELTS Writing is marked. It also answers what the marking criteria or band descriptors say, how one band differs from another, and what a criterion such as Coherence and Cohesion requires. Examples: "band 7 coherence and cohesion", "IELTS Writing marking criteria for band 6.5", "雅思写作评分标准 7分". It gives the public IELTS Writing band descriptors (May 2023 version) for Task 1 or Task 2. Give a band, a criterion, or both: one band gives all four criteria, and one criterion gives every band. With neither, it gives Bands 8, 7 an
