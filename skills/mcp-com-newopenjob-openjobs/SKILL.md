# OpenJobs

Search open jobs read directly from company careers pages. Free, read-only, no auth.

Hosted MCP server `https://newopenjob.com/mcp`, listed in the official MCP registry as `com.newopenjob/openjobs`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search open jobs** (`search.openjobs_search_jobs.search`): Search currently open jobs taken from company careers pages. Every filter is optional; combine them freely. Returns up to 20 jobs per page with the OpenJobs URL and the company's own apply link.
- **Search companies hiring** (`search.openjobs_search_companies.search`): Find companies with open roles, sorted by number of open jobs. Filter by name, headquarters country, role they hire for, or remote hiring.
- **Live job market totals** (`search.openjobs_get_job_market_stats.get`): Live totals across OpenJobs: open jobs, remote jobs, companies, and counts by role, remote region and country.
- **Search (jobs)** (`search.openjobs_search.search`): Keyword search over open jobs on OpenJobs (newopenjob.com). Returns up to 10 results, each with an id of the form job/<company>/<slug>.
