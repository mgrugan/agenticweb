# biseyvarmi.com – Etkinlik Rehberi

Upcoming theatre, concerts, stand-up, exhibitions and festivals in Türkiye. Read-only, no sign-in.

Hosted MCP server `https://mcp.biseyvarmi.com/mcp/gc5oul2x1d`, listed in the official MCP registry as `com.biseyvarmi/events`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Ask about events** (`tools.events_search.search`): Covers events in Türkiye (Turkey) only. Searches current listings on biseyvarmi.com from a plain question in Turkish or English, e.g. "Kadıköy'de bu hafta sonu konser", "tiyatro Ankara yarın", "Hamlet İstanbul", "kids events in Beşiktaş this weekend". Reads the place (city or district), the kind of event (konser, tiyatro, stand-up, sergi, festival, çocuk…) and the time (bugün, yarın, bu hafta sonu); the rest is searched as a title, performer or venue. Returns up to 10 events with ids; an id can be passed to fetch for dates, venues and prices.
