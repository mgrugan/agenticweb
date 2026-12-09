# PE Civil: Structural Reference Locator

Code citation → exact chapter PDF + page in the PE Civil: Structural exam standards; search; Qs

Hosted MCP server `https://pe-exam-env.vercel.app/mcp`, listed in the official MCP registry as `app.vercel.pe-exam-env/references`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List standards** (`search.references_list_standards.get`): Catalog of the exam-day standards available in the simulator: id, aliases, chapter PDFs (name, index, page count). Use the ids/aliases with the other tools.
- **Search references** (`search.references_search_references.search`): Ranked full-text search across the standards (or one standard). Returns page locations with short snippets and open links. Use "quotes" for exact phrases. Good for "where is the formula for …" questions when the section number is unknown.
- **List practice exams** (`search.references_list_exams.get`): Practice exams in the simulator (id, title, question count, minutes).
