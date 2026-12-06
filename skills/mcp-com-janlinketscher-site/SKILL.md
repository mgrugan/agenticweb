# Jan Linketscher

Profile and essays of Jan Linketscher (i22, Bonn), full-text search, and booking a call.

Hosted MCP server `https://janlinketscher.com/api/mcp`, listed in the official MCP registry as `com.janlinketscher/site`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Profile** (`search.site_get_profile.get`): Who Jan Linketscher is: managing director and shareholder of the digital agency i22 (Bonn), his background, how his texts are written, and how to contact him. Content is in German.
- **List essays** (`search.site_list_essays.get`): List the essays, newest first: title, date, one-sentence summary, topics, URL and slug. Optionally filter by topic slug. Also returns the available topics.
- **Search** (`search.site_search.search`): Full-text search across all essays and pages (about, context). Returns the best matches with title, URL and a short snippet. German queries work best.
- **Position on a question** (`search.site_get_position.get`): What Jan Linketscher has published on a question or topic: the best-matching passages from his own texts, each with title, URL and date. Nothing beyond the published texts; if nothing matches, it says so. Content is in English and German.
- **Does a conversation make sense?** (`search.site_get_fit_criteria.get`): Criteria for whether a conversation with Jan Linketscher makes sense for a concern. Three outcomes: book a call, send an inquiry by email, or no conversation. This server does not judge the request – apply the criteria to your user’s concern yourself.
- **Meeting types** (`search.site_list_meeting_types.get`): The kinds of calls that can be booked with Jan Linketscher ("kennenlernen" (Kennenlernen, 30 min, free), "sparring" (Sparring, 60 min, paid: €320 net plus 19% VAT = €380.80)), with duration, purpose and a booking link for humans.
