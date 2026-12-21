# Leviathan Systems Public Content

Search Leviathan Systems articles and services; read public documents and company scope.

Hosted MCP server `https://www.leviathansystems.co/mcp`, listed in the official MCP registry as `co.leviathansystems/public-content`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search published resources** (`search.public_content_search_resources.search`): Use question for a full buyer question and published excerpts, or q for short title terms such as colocation or GB300. Do not combine them. Use kind=service for commercial scope and kind=article for articles, field guides and GPU platform pages. Returns matching IDs, titles, canonical URLs and a next_cursor for the same query and kind.
- **Read company profile and service boundaries** (`search.public_content_read_company_profile.get`): Check fit for a US GPU deployment, including ordered hardware without a site or complete equipment list. The full profile links to supplier and facility responsibilities, installation, testing and sample handover records. Returns the canonical company URL and Markdown.
