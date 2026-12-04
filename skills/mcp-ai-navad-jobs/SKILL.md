# Navad

Search verified remote jobs free, and tailor resumes and cover letters with your Navad account.

Hosted MCP server `https://mcp.navad.ai/mcp`, listed in the official MCP registry as `ai.navad/jobs`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search remote jobs** (`search.jobs_search_jobs.search`): Searches Navad's remote job listings. Search terms are matched as written in job titles and descriptions; a multi-word search with few such matches returns the closest jobs by meaning instead, marked as related. Filters: category, work model, candidate location, seniority, minimum yearly salary in USD, languages the job requires, employment type, and posting age. Returns one page of job summaries, each with a link to its Navad page; summaries leave out the full description, which get_job returns. Works without an account.
- **List job locations** (`search.jobs_list_job_locations.get`): Lists the regions and countries accepted by the location filter of search_jobs. Works without an account.
- **List job languages** (`search.jobs_list_job_languages.get`): Lists the languages accepted by the languages filter of search_jobs, with their ISO 639-1 codes. Works without an account.
