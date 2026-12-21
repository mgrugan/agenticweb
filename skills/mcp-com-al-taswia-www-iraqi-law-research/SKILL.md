# Al-Taswia Iraqi Law Research

Read-only search of Al-Taswia's published Iraqi law articles. General information, not legal advice.

Hosted MCP server `https://al-taswia-iraqi-law-research.al-taswia.workers.dev/mcp`, listed in the official MCP registry as `com.al-taswia.www/iraqi-law-research`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search published articles** (`search.iraqi_law_research_search_articles.search`): Search pages already published on https://www.al-taswia.com. Read-only. Send a topic, not client names, contact details, or case files. Personal-status topics are refused. Each answer cites a law name, an article number, and a page URL.
- **List official legislation links** (`search.iraqi_law_research_list_official_sources.get`): List official legislation links already cited on published https://www.al-taswia.com pages. Read-only. Send a topic, not client data. Personal-status topics are refused.
- **Search the Iraqi law library** (`search.iraqi_law_research_search_laws.search`): Find laws, regulations and instructions in the Al-Taswia library by name (Arabic or English), law number, year, type, area, in-force status, or whether the full text is published. Returns Gazette issue/date, official source link, page URL and in-force status (only if the site states it; otherwise "unknown"). Read-only. Data comes only from law pages published at https://www.al-taswia.com/laws/. Send a law name, number, year or article, not client names, contact details, or case files. Personal-status topics are refused. General information, not legal advice.
