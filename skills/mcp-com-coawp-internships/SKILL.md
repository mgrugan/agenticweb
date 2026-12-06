# coawp

Search open internships, co-ops and student jobs from employers' own job boards. No account needed.

Hosted MCP server `https://coawp.com/mcp`, listed in the official MCP registry as `com.coawp/internships`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search roles** (`search.internships_search_roles.search`): Search open internships, co-ops and student jobs. Every argument is optional and they combine; a list matches any of its values. Newest first, except that roles with the query in their title or skills, and with more of the asked skills, come first. Returns the total, a page of roles (summary, places, terms, required skills, matched, applyUrl) and nextCursor. get_roles has the full posting.
- **List filters** (`search.internships_list_filters.get`): The values search_roles filters by, each with how many open roles have it. show "overview" (default): types, fields, categories, majors, required languages, work terms and term lengths. show "companies", "skills" or "places", with an optional query, looks those up by name.
