# HuntBoard

Search real, recent job postings from company career pages and ATS boards, scored for fit.

Hosted MCP server `https://huntboard.ai/mcp`, listed in the official MCP registry as `ai.huntboard/huntboard`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List covered locations and roles** (`search.huntboard_list_coverage.get`): The countries, cities, remote-in-country pages and job roles HuntBoard keeps browse pages for, each with its public page URL. Useful to pick locations and titles before searching.
