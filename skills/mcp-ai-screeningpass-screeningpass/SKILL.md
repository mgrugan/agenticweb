# Screeningpass

Search jobs and internships read on employers' own career sites, and find the recruiter contact.

Hosted MCP server `https://www.screeningpass.ai/mcp`, listed in the official MCP registry as `ai.screeningpass/screeningpass`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search funding rounds** (`search.screeningpass_search_funding_rounds.search`): Search the Screeningpass Funding Radar: public startup funding rounds announced since January 2026 in the open countries (source: Dealroom public dashboard). Filter by words, place, sector, stage, announcement date, USD amount, or startups hiring now (hiring_only). facets counts stages, countries, cities and sectors, to refine. For a startup's offers, call search_jobs with company.
