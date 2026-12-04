# Own It

Maps who controls a business web presence (domain, DNS, hosting, site) and the cost of leaving.

Hosted MCP server `https://mcp.modernmustardseed.com/own-it`, listed in the official MCP registry as `com.modernmustardseed/own-it`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List detection rules** (`tools.own_it_list_fingerprints.get`): List the rules Own It uses to name vendors: website platforms, hosts, agency builders and reseller registrars, DNS hosts, email providers, tag ID formats, call tracking, booking and CRM widgets, and profile sites, each with its public marker, portability rating and source. Without kind it returns counts per kind. Static reference, no network access.
