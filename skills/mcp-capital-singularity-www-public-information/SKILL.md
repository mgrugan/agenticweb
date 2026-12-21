# Singularity Capital public information

Read company details and browse or search Singularity Capital AS's published investment portfolio.

Hosted MCP server `https://www.singularity.capital/mcp`, listed in the official MCP registry as `capital.singularity.www/public-information`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get company details** (`search.public_information_get_company.get`): Get the public identity, investment focus, founder and contact details of Singularity Capital AS in Bergen, Norway.
- **List published investments** (`search.public_information_list_investments.get`): List all investments published in the Singularity Capital website portfolio, including descriptions, categories, status and company links. Returns an error if the public source is unavailable.
- **Search published investments** (`search.public_information_search_investments.search`): Search the published portfolio by text, category and status, ordered by name then stable ID. Returns one page and an opaque nextCursor. Keep filters unchanged across pages. If the portfolio changes, restart without cursor. No credentials required.
