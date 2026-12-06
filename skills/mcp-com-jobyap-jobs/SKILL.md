# JobYap Job Search

Search job postings aggregated from companies' careers sites, plus each job's discussion thread.

Hosted MCP server `https://mcp.jobyap.com/mcp`, listed in the official MCP registry as `com.jobyap/jobs`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search jobs** (`search.jobs_search_jobs.search`): Search JobYap's aggregated job postings with structured filters. Fast (under a second): use it to browse, list, count or page through postings and to answer general questions about who is hiring. To find the best postings for one specific person (a resume, or their experience, skills or visa needs), use match_jobs instead. The text query matches job titles only (case-insensitive substring) — try synonyms or shorter tokens when results are thin. Company names must exactly match values from list_companies; locations must be identifiers from search_locations. work_mode matches jobs explicitly mar
- **Search locations** (`search.jobs_search_locations.search`): Resolve a free-text place name ("toronto", "Japan", "Texas") to the location identifiers search_jobs accepts (country-XX, state-XX-YY, city-XX-YY-name). Searches every place JobYap knows, not only those with current openings, so an identifier may match no jobs. City display omits the state, and the list can be shorter than limit.
- **List companies** (`search.jobs_list_companies.get`): List every company JobYap tracks with its active job count and JobYap company-page URL. Use the exact names as search_jobs company filters.
- **JobYap stats** (`search.jobs_get_job_stats.get`): Aggregate stats: companies tracked, active job count, and the newest posting date.
- **Search JobYap (deep research)** (`search.jobs_search.search`): Search JobYap job postings by natural-language query. Matches job titles, falling back to significant keywords when the full phrase finds little. Returns result ids, titles and citable URLs for use with fetch. For structured filtering (location, company, remote, freshness) prefer search_jobs.
