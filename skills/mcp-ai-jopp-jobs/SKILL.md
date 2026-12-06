# jopp

Search open jobs in Switzerland and Liechtenstein and read jopp job briefs.

Hosted MCP server `https://jopp.ai/mcp`, listed in the official MCP registry as `ai.jopp/jobs`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search jobs in Switzerland** (`search.jobs_search_jobs.search`): Search open jobs in Switzerland and Liechtenstein by keywords and filters. Only jobs whose advert is still online are returned. Lehrstellen are listed only with segment apprenticeships. Returns up to 20 jobs per page, newest first for filter-only searches; keyword searches rank by relevance, favouring recent adverts and mixing companies. Use get_job for a job's full description.
- **List job categories** (`search.jobs_list_categories.get`): jopp's occupation categories and their roles, for the category and role filters of search_jobs. Pass a category key to get its roles with typical job titles.
- **Search jobs (simple)** (`search.jobs_search.search`): Keyword search over open jobs in Switzerland; returns ids, titles and links. search_jobs offers filters and more fields.
