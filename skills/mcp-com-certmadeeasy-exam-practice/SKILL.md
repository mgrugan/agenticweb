# Cert Made Easy

Look up certification exams and practise free exam-style questions with explanations.

Hosted MCP server `https://certmadeeasy.com/mcp`, listed in the official MCP registry as `com.certmadeeasy/exam-practice`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search certification exams** (`tools.exam_practice_search_exams.search`): Find certification exams by official code (e.g. "SAA-C03", "CIPP/E"), name (e.g. "Azure Administrator") or topic (e.g. "GDPR"). Returns the matching practice sets with their size, free questions and price. Use it when the user names an exam or certification, to see whether it is covered and get its set_id.
- **List exams by vendor** (`tools.exam_practice_list_exams.get`): Without a vendor, list the certification vendors covered and how many exams each has. With a vendor (a name such as "Microsoft Azure" or a code such as "aws", "iapp", "isc2"), list that vendor's exams. Use it when the user asks which vendors or exams are covered.
