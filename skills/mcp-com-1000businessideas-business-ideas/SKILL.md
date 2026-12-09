# 1000 Business Ideas

Search, compare and explore nearly 1,000 real-world business types with plain-English profiles.

Hosted MCP server `https://www.1000businessideas.com/mcp`, listed in the official MCP registry as `com.1000businessideas/business-ideas`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search business ideas** (`search.business_ideas_search_business_ideas.search`): Find small business types by keyword and filters, e.g. home-based businesses under $50k to start, or businesses that often come up for sale. Each result has a summary, its classification, the facts object (startup cost, owner earnings, sale price and multiple, payback years, whether a bank loan is realistic) and a url. Words in query must all match a name, alias, category or description. Within one filter any listed value matches; every filter given must match. Results are paged: total and has_more say whether to fetch more with offset.
- **Random business ideas** (`search.business_ideas_random_business_ideas.get`): Draw random business types, optionally within the same filters as search_business_ideas. Good for 'surprise me' or brainstorming. Each result includes its facts and url. Pass the same seed to repeat a draw.
- **List categories** (`search.business_ideas_list_categories.get`): The 25 industry categories, each with its slug (for the category filter), a description and how many businesses it has.
- **Describe the taxonomy** (`search.business_ideas_describe_taxonomy.get`): Every filter with its allowed values, a plain description of each value and how many businesses have it, plus the ready-made presets. Call it once before filtering if you are unsure which value fits what the user asked for.
