# OpenNash Jobs

Official job listings at Forbes Global 2000 companies: search, new and removed jobs, hiring trends.

Hosted MCP server `https://jobs.opennash.com/mcp`, listed in the official MCP registry as `com.opennash.jobs/opennash-jobs`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search jobs** (`search.opennash_jobs_search_jobs.search`): Search official job listings at Forbes Global 2000 employers and other large employers by role words, company and job location. Results are compact (call get_job for a full description); company_evidence holds each employer's evidence date and coverage warnings; top_companies counts the employers with the most matches. Repeat postings (same company, title, location) are folded into repeat_postings unless show_repeats=true. Read warnings: they explain empty results and how filters were read. Location filters are where the job is, never the user's own location. Listings are observed, not confirm
- **List job changes** (`search.opennash_jobs_list_job_changes.get`): List dated job events, newest first: new (first seen), removed (confirmed absent in complete runs) or returned. Filter by company, date, event, job family and country; follow next_cursor with identical filters. Preserve evidence dates and completeness caveats.
- **Market hiring trends** (`search.opennash_jobs_get_market_trends.get`): Observed open roles per week across covered employers, by job family (function), country or seniority, for the last 1-26 calendar weeks: the top values per week, or one value. Counts move with coverage and partial inventories.
- **Research search** (`search.opennash_jobs_search.search`): For deep-research connectors that need search and fetch: free-text search over jobs and companies, returning ids for fetch. For filtered job search (location, company, date, paging) use search_jobs.
