# Meeting planner (meeting.mobayilo.com)

Find meeting times across time zones, convert times, look up cities. Free, no sign-up.

Hosted MCP server `https://meeting.mobayilo.com/mcp`, listed in the official MCP registry as `com.mobayilo/meeting`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search cities** (`search.meeting_search_cities.search`): Look up cities by name and get each one's IANA time zone (`tz`), country and coordinates, most populous first. Use it to turn a city name such as "Kigali" or "Paris" into the time zone that find_meeting_times, convert_time and get_current_time need. A name can match several places (Paris, France and Paris, Texas); check country and region. Results can be passed as-is to create_share_link.
