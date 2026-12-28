# Examova - Exam Prep

CIPS L4, PMP, CAPM, PRINCE2 7, ITIL 5, Google GenAI Leader, PSM I, PSPO I, Lean Six Sigma Green Belt

Hosted MCP server `https://examova.com/api/mcp`, listed in the official MCP registry as `com.examova/mcp`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List Certifications** (`tools.mcp_list_certifications.get`): List current Examova certifications and practice tracks with subjects, providers and public pages.
- **Get CIPS Written Practice** (`tools.mcp_get_written_practice.get`): Get a short written-answer planning exercise for CIPS Level 4 module L4M1 or L4M8, with a checklist and a public guide. The exercise is for self-review and does not score a submission.
- **Find Study Guides** (`tools.mcp_search_guides.search`): Find public Examova articles by topic, exam or module. Returns titles, brief summaries and article links.
- **Get CIPS Exam Schedule** (`tools.mcp_get_exam_schedule.get`): Get CIPS Level 4 exam sittings, booking windows and results dates. Can filter by written or objective assessment and year. Includes the next listed and next bookable sitting.
- **Compare Exams** (`tools.mcp_compare_certifications.get`): Compare the subject matter, edition and assessment formats of named certifications or practice tracks. Omitting names compares the current catalog.
- **Search Examova Resources** (`tools.mcp_search_site.search`): Find relevant public certification pages, sections, lesson previews, practice, guides, schedules or help using an exam-prep request in plain language.
