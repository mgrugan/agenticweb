# BookTheTee Golf Tee Times

Find public golf courses near NYC and get official tee-time booking links.

Hosted MCP server `https://bookthetee.com/mcp`, listed in the official MCP registry as `com.bookthetee/golf`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search golf courses** (`search.golf_search_courses.search`): Search public golf courses (currently NYC metro) with official tee-time booking links. Filters are optional. Courses with unknown fee/location are excluded only when that filter is set. Does not check live tee-time availability; `date` is echoed back with booking-window notes.
