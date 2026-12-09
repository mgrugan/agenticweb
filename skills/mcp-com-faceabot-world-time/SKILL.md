# Faceabot World time

Current time, time zones and time conversion for any city in the world. Free, no key.

Hosted MCP server `https://faceabot.com/tools-mcp/world-time`, listed in the official MCP registry as `com.faceabot/world-time`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Current time anywhere** (`tools.world_time_world_time.get`): Current local time, date, weekday, UTC offset and daylight-saving status for any city, country or time zone in the world (any language: "Tokyo", "東京", "Brasil", "America/New_York", "UTC+3"). Countries with several time zones return each zone. Use when: someone asks what time it is somewhere, or you need a place's time zone. Example: {"place":"Sydney"}
- **Convert a time between places** (`tools.world_time_convert_time.get`): Converts a local time from one place to one or more other places, handling daylight saving on that date (meeting planning). Use when: "15:00 in Paris is what time in New York?", "schedule a call at 9 am San Francisco for London and Tokyo". Example: {"time":"15:00","from":"Paris","to":["New York","Tokyo"],"date":"2026-11-03"}
