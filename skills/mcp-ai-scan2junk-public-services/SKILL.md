# Scan2Junk AI

Find removal items, check Greater Boston service eligibility and windows, and read disposal guides.

Hosted MCP server `https://mcp.scan2junk.ai/mcp`, listed in the official MCP registry as `ai.scan2junk/public-services`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **get_company_information** (`search.public_services_get_company_information.get`): Official Scan2Junk services, operator, pricing policy and customer booking destinations.
- **search_catalog** (`search.public_services_search_catalog.search`): Search the live removal catalog. Unit rates are not a final quote; a missing price requires review.
- **get_dumpster_options** (`search.public_services_get_dumpster_options.get`): Current rental packages, distance bands, charges and published terms. Not an address-specific final quote.
- **search_resources** (`search.public_services_search_resources.search`): Find public guides in the current Scan2Junk resource registry. Results are references, not service decisions.
- **get_disposal_guidance** (`search.public_services_get_disposal_guidance.get`): Find relevant disposal references. Municipal rules and provider terms are separate; check the responsible municipality for current fees and dates.
