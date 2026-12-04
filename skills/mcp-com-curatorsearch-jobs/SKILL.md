# CuratorSearch

Live museum and curatorial job listings from institutions' own careers pages, plus a salary archive.

Hosted MCP server `https://curatorsearch.com/mcp`, listed in the official MCP registry as `com.curatorsearch/jobs`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search museum jobs** (`tools.jobs_search_jobs.search`): Search live museum, gallery and curatorial job listings, gathered daily from institutions' own career pages. Returns up to 20 roles, newest first, each with its curatorsearch.com page.
- **Curatorial pay transparency** (`tools.jobs_salary_transparency.get`): How many live museum and curatorial postings state a salary, and the median advertised figure among those that do -- the CuratorSearch Curatorial Pay Archive headline number, computed live.
