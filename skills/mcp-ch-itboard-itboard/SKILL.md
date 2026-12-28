# itboard.ch

Search open IT jobs in Switzerland, read job ads and estimate IT salaries. Read-only, no login.

Hosted MCP server `https://www.itboard.ch/mcp`, listed in the official MCP registry as `ch.itboard/itboard`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search IT jobs in Switzerland** (`search.itboard_search_jobs.search`): Searches the open IT job ads on itboard.ch, a job board for IT jobs in Switzerland. All filters are optional and combine with AND. Returns the number of matches and one page of results (10 by default, at most 25), each with title, company, place, work mode, workload, salary if the employer published one, skills, posting date and the URL of the ad. Results are paged: next_offset in the answer is the offset of the next page, or null on the last one. Each result is a summary of the ad, not its full text.
