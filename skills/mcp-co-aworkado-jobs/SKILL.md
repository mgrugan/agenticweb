# Aworkado

Live remote and hybrid jobs from employers' career pages. Free, read-only, no account.

Hosted MCP server `https://aworkado.co/mcp`, listed in the official MCP registry as `co.aworkado/jobs`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search remote and hybrid jobs** (`tools.jobs_search_jobs.search`): Search live remote and hybrid job postings on Aworkado, collected daily from employers' own career pages. Returns up to 10 of the newest matching postings with their Aworkado links, and the total number of matches. All filters are optional and combine with AND.
- **Browse job results** (`tools.jobs_browse_jobs.get`): The job widget's paged search. Same filters as search_jobs; level takes a comma-separated list.
