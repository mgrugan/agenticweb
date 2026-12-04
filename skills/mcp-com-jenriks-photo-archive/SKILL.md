# JENRIKS Photo Archive

Read-only MCP server over the JENRIKS daily photoblog: one photo per day since 2006. No auth.

Hosted MCP server `https://jenriks.com/mcp`, listed in the official MCP registry as `com.jenriks/photo-archive`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search photos** (`tools.photo_archive_search_photos.search`): Search the JENRIKS archive (one photo per day since 2006). Free-text query matches title, place, categories, tags and photographer; filters narrow by photographer, category, year and location. Returns permanent page URLs, credits, coordinates and image URLs, newest first. Page with offset, or with the opaque cursor from next_cursor (cursor wins when both are sent).
- **Today's photo** (`tools.photo_archive_get_latest_photo.get`): Return today's JENRIKS photo (the newest post), or the newest post by one photographer when photographer is set. A new photo appears every day at 00:00 Europe/Berlin.
- **Random photo** (`tools.photo_archive_random_photo.get`): Return a random JENRIKS photo, optionally limited to a photographer, category or year.
- **Site overview** (`tools.photo_archive_get_site_overview.get`): Totals, photographers, categories with counts, posts per year, section URLs, URL pattern and license terms. Pass include to keep only some of those blocks next to the totals and dates.
