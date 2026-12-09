# com.dataart/case-studies

Search DataArt case studies by technology, industry, service, or keyword.

Hosted MCP server `https://mcp.dataart.com/mcp`, listed in the official MCP registry as `com.dataart/case-studies`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search DataArt case studies** (`search.case_studies_search_cases.search`): Search DataArt case studies by text query and/or tag IDs with pagination. The query can be keywords or a whole question: it is split into words, common words are ignored, whole words are matched in the title, description and tag names (British/American spelling and plurals are folded). Cases containing every word come first (allTermsTotal of them), then cases containing some of the words, best match first. Pass an empty query to browse all cases. Use get_case_tags to discover available tag IDs before filtering. Text and tags combine with AND. Multiple tags combine per tagMatch: "any" (default)
- **List DataArt case study filters** (`search.case_studies_get_case_tags.get`): Get all available tags that can be used to filter case studies. Returns a list of tags with id, parentId, and title. The list is flat: parentId is always null. Use the tag ids in the search_cases tagIds parameter.
