# 1000 Business Ideas

Search, compare and explore nearly 1,000 real-world business types with plain-English profiles.

Hosted MCP server `https://www.1000businessideas.com/mcp`, listed in the official MCP registry as `com.1000businessideas/business-ideas`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search business ideas** (`search.business_ideas_search_business_ideas.search`): Search and filter the catalogue. Free-text query matches names, aliases, categories and descriptions (all words must match). An idea matches a filter if it has any of the listed values, and must match every filter given. Returns summaries; set include_overview for full write-ups.
- **Random business ideas** (`search.business_ideas_random_business_ideas.get`): Draw random business types, optionally within filters. Pass a seed for a reproducible draw.
- **List categories** (`search.business_ideas_list_categories.get`): The 25 industry categories with slugs, descriptions and counts.
- **Describe the taxonomy** (`search.business_ideas_describe_taxonomy.get`): Every filter dimension with its allowed values, what each one means, and counts, plus the available presets. Call this before filtering if unsure what a value means.
