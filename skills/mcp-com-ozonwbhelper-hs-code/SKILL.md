# Ozon WB Helper - HS Code

Read-only HS/CN10 customs codes: exact search, official names, hierarchy, CN10/INT6 relations.

Hosted MCP server `https://ozonwbhelper.com/mcp/hs-code`, listed in the official MCP registry as `com.ozonwbhelper/hs-code`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **HS Code 数据版本 / Dataset information** (`search.hs_code_get_hs_code_dataset_info.get`): Get active INT and CN dataset versions, official sources, effective dates, chapter metadata, supported scopes and result limits.
- **搜索 HS Code / Search HS codes** (`search.hs_code_search_hs_code.search`): Search active HS records by exact digits, code prefix, or official Chinese/English commodity name. Numeric queries prioritize exact then prefix matches; longer, more specific codes rank first within the same match class.
- **浏览 HS Code 层级 / List child codes** (`search.hs_code_list_hs_code_children.get`): List direct children for an INT or CN node. Omit parentCode for top-level two-digit chapters. Use detail/search when a parent code is unknown.
