# Alexandria Archive

History of Alexandria, Egypt: search the archive, read articles, find events and prints.

Hosted MCP server `https://www.alexandria-archive.com/mcp`, listed in the official MCP registry as `com.alexandria-archive/archive`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search the Alexandria Archive** (`search.archive_search_archive.search`): Search historical photographs, documents, maps, articles, and events of the Alexandria Archive. Query can be Arabic or English (e.g. 'Stanley Bridge', 'كوم الدكة'). Returns titles and canonical URLs.
- **List recent articles** (`search.archive_list_recent_articles.get`): List the most recently published articles (id, title, excerpt, date, URL).
- **List partner institutions** (`search.archive_list_institutions.get`): List museums, libraries, archives and other institutions that publish their collections on the Alexandria Archive. Returns name, type, item count and canonical URL.
- **Upcoming events in Alexandria** (`search.archive_list_upcoming_events.get`): List the Alexandria Archive's upcoming events — heritage walks, workshops, talks — soonest first, with date, place, price in Egyptian pounds (or free) and the page where a person books a seat. Use for questions like 'what is on in Alexandria this week' or 'a history walk in Alexandria'.
- **The archive's shop** (`search.archive_list_store_products.get`): List products on sale in the Alexandria Archive's store — prints, books and gifts about the city — with price in Egyptian pounds and the product page. Sales support the archive.
- **How to reuse a picture from the archive** (`search.archive_get_licensing_info.get`): Explain how an image or document from the Alexandria Archive may be reused or licensed (publication, broadcast, commercial use), and where the request is made. Pass itemId for one archive record; omit it for the general terms.
