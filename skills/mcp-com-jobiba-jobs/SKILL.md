# Jobiba Jobs: Job Search, Salary, CV & Apply

Search live jobs worldwide, check salaries, tailor your CV and apply with your OK.

Hosted MCP server `https://jobiba.com/mcp/jobs`, listed in the official MCP registry as `com.jobiba/jobs`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Jobiba jobs** (`search.jobs_search_jobs.search`): Search active Jobiba vacancies by role or skill keywords, location, work mode, employment type, experience level and salary range (a salary range needs a currency and pay period). Returns job cards with title, company, location, published pay, skills, a description excerpt and URLs, with paging.
- **Get Jobiba job details** (`search.jobs_get_job.get`): Retrieve one active Jobiba vacancy by jobId or slug: sanitized full description, published salary, skills, location and canonical URL. Inactive or expired postings are not returned.
