# Lantern Grants

Search open research funding calls worldwide; links to each call and the funder's page.

Hosted MCP server `https://lanterngrants.com/mcp`, listed in the official MCP registry as `com.lanterngrants/grants`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search open research funding calls** (`search.grants_search_open_calls.search`): Search open research funding calls (grants, fellowships, prizes) that accept applications now. Matches by meaning, so describe the research in plain words. Filters: field, career stage, citizenship/residency the applicant has, funder region, deadline window, award size in US dollars, and nonprofit_can_apply (calls whose official applicant types include nonprofits; on by default when the words describe a nonprofit). Returns up to 20 calls with deadline, amount, eligibility, a short summary, our page link and the funder's official link.
- **Open research funding calls closing soon** (`search.grants_list_closing_soon.get`): List open research funding calls with a fixed deadline in the next N days (default 30, at most 60), soonest first. Optional filters: field, career stage, citizenship/residency, funder region.
