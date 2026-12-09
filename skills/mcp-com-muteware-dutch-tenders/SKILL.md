# Muteware Dutch tenders

Search and read public tenders in the Netherlands (TenderNed): open calls, awards, deadlines.

Hosted MCP server `https://muteware.com/mcp/tenders`, listed in the official MCP registry as `com.muteware/dutch-tenders`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Dutch public tenders** (`search.dutch_tenders_search_dutch_tenders.search`): Searches the public tenders of the Netherlands on TenderNed, the tendering platform of the Dutch government. By default it returns calls that are still open for bids; it can also return award notices and prior notices. Filter by words (in Dutch), kind of contract (works, supplies, services), CPV code, region and dates. Returns title, buyer, publication date, deadline with the days left, procedure, a short summary and the link, with the total number found. Open data of TenderNed (CC0); the announcement on TenderNed is leading.
- **List new Dutch tenders** (`search.dutch_tenders_new_dutch_tenders.get`): Lists the calls for tenders in the Netherlands that were published in the last days (default: since yesterday) and are still open for bids, newest first, from TenderNed. Made for a daily or weekly check: give words (in Dutch), a kind of contract, a CPV code or a region to follow one market. Returns title, buyer, publication date, deadline with the days left, a short summary and the link.
