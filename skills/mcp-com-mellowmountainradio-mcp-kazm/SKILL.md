# KAZM Mellow Mountain Radio

KAZM 106.5 FM/780 AM: now playing, weather, fire alerts, road conditions & concerts (Sedona, AZ).

Hosted MCP server `https://mcp.mellowmountainradio.com/mcp`, listed in the official MCP registry as `com.mellowmountainradio.mcp/kazm`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Now Playing** (`travel.kazm_get_now_playing.get`): Returns the song currently on air: title, artist, album, artwork URL, start time, and stream URL.
- **Listener Count** (`travel.kazm_get_listener_count.get`): Returns the current live listener count across all mounts, plus per-mount breakdown.
- **Song History Search** (`travel.kazm_search_song_history.search`): Returns the most recently played songs (up to 25). Optionally filter by keyword in title or artist.
- **get_school_closures** (`travel.kazm_get_school_closures.get`): Checks Sedona-area schools for published closure, delay or early-dismissal announcements. IMPORTANT: this reports whether an ANNOUNCEMENT WAS FOUND, not whether schools are open. There is no structured closure feed for this area, so a clean result means nothing was found in the sources checked — never that school is in session. Always defer to the district link returned.
- **Fire Restrictions** (`travel.kazm_get_fire_restrictions.get`): Returns current fire restriction level and fire danger rating for the Sedona / Coconino National Forest area. Includes any active Stage 1 or Stage 2 restrictions and Sedona-area alerts.
- **Weather Conditions** (`travel.kazm_get_weather.get`): Returns current conditions and a 7-day forecast for Sedona AZ from Open-Meteo (free, no key required).
