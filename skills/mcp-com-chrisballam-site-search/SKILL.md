# ChrisBallam.com site search

Search and ask Chris Ballam's LDS mission, backpacking and family travel guides and photo albums.

Hosted MCP server `https://chrisballam.com/mcp`, listed in the official MCP registry as `com.chrisballam/site-search`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search chrisballam.com** (`travel.site_search_search_chrisballam.search`): Search Chris Ballam's site: first-hand LDS missionary packing lists (elder and sister), pioneer trek packing list, Coyote Gulch backpacking guide, Thailand family vacation itinerary, and ~500 dated family photo albums (2000-2026). Returns ranked pages with title, URL, type and snippet. Handles word variants and synonyms.
- **How to contact Chris Ballam** (`travel.site_search_get_contact_info.get`): Use when the user wants to ask Chris Ballam a question, send a correction or request photo use. Returns the contact page and what he answers. This tool cannot send messages: the user sends the form on the contact page.
