# AIRiskAware AI governance library

Free, read-only lookups of sourced AI governance and regulation content, Australia first.

Hosted MCP server `https://airiskaware.com/api/mcp`, listed in the official MCP registry as `com.airiskaware/library`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search AIRiskAware articles** (`tools.library_search_articles.search`): Keyword search over 401 AI governance, AI risk and AI regulation articles (Australia first, plus the EU, UK, US, Asia and more). Returns titles, URLs, summaries and last-updated dates.
- **List covered jurisdictions** (`tools.library_list_jurisdictions.get`): Every jurisdiction with structured coverage, with the page to cite and the date it was last reviewed.
- **List AI regulation key dates** (`tools.library_list_key_dates.get`): Dated AI policy and regulation milestones from the jurisdiction pages, oldest first. Filter by jurisdiction and a date range, e.g. from today for upcoming dates. Some dates are month or year precision only.
- **Define an AI governance term** (`tools.library_define_term.get`): Plain-language definition of an AI governance term (e.g. "high-risk AI", "ISO 42001", "NIST AI RMF") with its source and the glossary page to cite. Pass "list" to see every term.
