# HeyRole

Search remote jobs, read postings and get application links. No account or API key required.

Hosted MCP server `https://heyrole.ai/mcp`, listed in the official MCP registry as `ai.heyrole/heyrole`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search remote jobs** (`search.heyrole_search_jobs.search`): Search active remote postings using explicit filters. Ordered by first discovery, newest first. Returns compact summaries and an optional cursor; does not assess personal eligibility.
- **Get job filters** (`search.heyrole_get_filters.get`): Get accepted location, function, seniority and employment keys, plus an alphabetical sample of currently observed skills.
- **Search companies** (`search.heyrole_search_companies.search`): Find companies by name, domain or industry, ordered by open remote jobs. Pass a company_id to search_jobs for its active postings. Continue with next_page and the same filters and limit.
