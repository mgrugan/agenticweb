# Tikanti

Read-only search and read access to Tikanti's Hebrew home-repair guides. Public data only.

Hosted MCP server `https://tikanti.it.com/api/mcp`, listed in the official MCP registry as `com.it.tikanti/tikanti`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **tikanti_list_guides** (`search.tikanti_tikanti_list_guides.get`): List every published home-repair guide on תיקנתי (Hebrew). Returns slugs, titles, summaries, categories and canonical URLs.
- **tikanti_search_guides** (`search.tikanti_tikanti_search_guides.search`): Search published repair guides by Hebrew or English text (title, summary, product, brand, model).
- **tikanti_list_categories** (`search.tikanti_tikanti_list_categories.get`): List guide categories with their real guide counts.
