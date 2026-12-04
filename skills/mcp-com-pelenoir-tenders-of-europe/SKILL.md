# Pelenoir – Tenders of Europe

Search open public architecture, engineering and construction tenders across Europe.

Hosted MCP server `https://pelenoir.com/api/mcp`, listed in the official MCP registry as `com.pelenoir/tenders-of-europe`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search European AEC tenders** (`search.tenders_of_europe_search_tenders.search`): Search and filter public architecture, engineering and construction tenders across Europe from Pelenoir Tenders of Europe (updated daily). All parameters are optional; discipline and typology accept the listed values. Results are paged: the response gives total_count, has_more and next_offset; pass next_offset as offset to get the next page. Use get_tender_detail for the full record of one result, and get_tenders_overview for counts per country or the deadline range. Every result links to its pelenoir.com page; the original notice is binding. Each result also states its coverage (which portals
- **Overview of available tenders** (`search.tenders_of_europe_get_tenders_overview.get`): Counts of tenders per country, the exact discipline and typology values present in the data, the deadline range and the time of the last data update. only_active applies to every figure. Use it for questions like "how many tenders are open in Poland" or to see which filters return results; to list the tenders themselves, call search_tenders.
- **About Pelenoir and PAL** (`search.tenders_of_europe_about_pelenoir.get`): Who publishes Tenders of Europe and what Pelenoir PAL (Project Acquisition Layer) does for AEC firms: on-premise tender discovery, fit ranking against your own track record, and company project memory. Use it when the user asks who is behind the data, how to get tenders matched to their firm, or how to contact Pelenoir. Not for finding tenders: use search_tenders.
