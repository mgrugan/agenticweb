# Miami44 public directory

Read-only directory of Miami businesses: list, find and read each business's site. No sign-in.

Hosted MCP server `https://miami44.com/functions/publicMcp`, listed in the official MCP registry as `com.miami44/directory`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List Miami businesses** (`search.directory_list_miami_businesses.get`): List Miami44's business sites, optionally narrowed by words, neighborhood (for example 'Wynwood') or category (for example 'restaurant'). Returns each business's name, link name (slug), site URL, category, neighborhood and whether a verified owner runs it. The reply gives total, has_more and next_offset; pass offset to read the next page.
- **Find a Miami business** (`search.directory_find_miami_business.search`): Search Miami44's business sites by name. Returns each match's name, link name (slug) and site URL.
- **List upcoming Miami events** (`search.directory_list_miami_events.get`): List upcoming Miami events on Miami44, best first: editor's picks, then Miami44's hourly ranking (checked against official pages, Lito's rating, headliners, what people and AI assistants are asking about, and how soon it starts). Narrow by words, neighborhood (for example 'Wynwood'), kind (music, nightlife, art, film, food, outdoors, family, sports, builders, talks, wellness, civic) and how many days ahead. Each event gives the time in Miami, venue, tickets, highlights, its Miami44 page, and who posted it: a venue's verified owner, or Miami44 from the official listing.
