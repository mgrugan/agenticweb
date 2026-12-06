# Envisioning

Search Envisioning's technology research, vocabulary and Hindsight graded forecasts. Read-only.

Hosted MCP server `https://www.envisioning.com/mcp`, listed in the official MCP registry as `com.envisioning/mcp`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search envisioning.com** (`search.mcp_search_site.search`): Search every page on envisioning.com: services, research hubs, technologies, vocabulary terms, reports, case studies, science-fiction origins, newsletter issues and methodology chapters. Returns titles and URLs; read one with get_page.
- **List research hubs** (`search.mcp_list_hubs.get`): List Envisioning's research hubs: living collections of emerging technologies per domain (climate, defense, health, quantum and more), each with its technology count. Use a hub slug with search_technologies.
- **Search technologies** (`search.mcp_search_technologies.search`): Search Envisioning's technology research (over 4,000 technologies across all hubs) by words in the title or summary, optionally within one hub or one kind. Each result has up to three ratings named the way its hub defines them (most hubs: Technology Readiness Level 1 to 9, Impact 1 to 5, Investment 1 to 5; some hubs use their own measures), its kind, the date its text describes (as_of) and its last review date when known, and its URL. Read one in full with get_technology.
- **Signals feed** (`search.mcp_signals_feed.get`): Dated Signals Briefs from Envisioning Signals, newest first: public, tagged briefs on what is changing, each with its date, summary, topics, the Signals URL and the source scans. Filter by topic (matched on title, summary and topic tags) and by a date range (YYYY-MM-DD). Client workspaces are not included.
- **Search the vocabulary** (`search.mcp_search_vocab.search`): Search Envisioning's AI and machine-learning vocabulary (an encyclopedia of terms, concepts and techniques) by words in the term or its summary.
- **Search graded forecasts** (`search.mcp_search_hindsight.search`): Search Hindsight: published technology forecasts (IMF, OECD, Gartner, MIT Technology Review, Kurzweil and others) graded against what happened. Search by subject, e.g. 'quantum computing'. Each subject lists its forecasts with publisher, year and verdict. Use it for base rates before you trust a new forecast. Read one forecast with get_hindsight_claim.
