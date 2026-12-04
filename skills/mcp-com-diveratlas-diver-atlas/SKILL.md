# Diver Atlas

Read-only dive-site atlas: search sites, sourced site plates, conditions, suitability checks.

Hosted MCP server `https://www.diveratlas.com/mcp`, listed in the official MCP registry as `com.diveratlas/diver-atlas`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **search_sites** (`search.diver_atlas_search_sites.search`): Search dive-site summaries. Each item includes a verification tier and a canonical URL for citation.
- **list_centres** (`search.diver_atlas_list_centres.get`): Public centre fields already shown on centre pages. No phone, email, or ranking.
- **search_guides** (`search.diver_atlas_search_guides.search`): Search public island and topic guides by keyword in title or description.
- **list_learn_pages** (`search.diver_atlas_list_learn_pages.get`): List learn articles (certification explainers and FAQ pages).
