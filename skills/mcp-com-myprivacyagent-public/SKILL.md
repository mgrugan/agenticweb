# com.myprivacyagent/public

Read-only opt-out guides, removal routes for 950+ data brokers, and privacy library search.

Hosted MCP server `https://myprivacyagent.com/api/mcp`, listed in the official MCP registry as `com.myprivacyagent/public`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List available opt-out guides** (`search.public_list_opt_out_guides.get`): Summaries of every curated website guide and retired-site explanation, without duplicates. Includes kind, domain, category, documented method and content review date. Undocumented facts are null. Supports paging and category filters.
- **Search the public privacy library** (`search.public_search_privacy_library.search`): Search My Privacy Agent's published articles, opt-out guides, help answers, and plan facts about data brokers, opt-outs, relisting, pricing and service limitations. Returns ranked hits with canonical source URLs.
- **Read the My Privacy Agent service overview** (`search.public_get_service_overview.get`): The public service description: tool scope, optional website pages for a private check, listing review and pricing, service limitations, and registry statistics. Contains public reference information only.
- **Read current library coverage** (`search.public_get_library_verification_sta.get`): Read the actual catalog size, distinct route variants, current verified counts, checks captured today and the latest scheduled sweep. Counts include only native evidence that is still current; inventory rows, aliases and agent callbacks never count as verified.
