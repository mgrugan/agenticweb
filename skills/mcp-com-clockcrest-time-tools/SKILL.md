# ClockCrest time tools

Time zones, holidays, business days, calendars, sun, moon, prayer times, weather and market hours.

Hosted MCP server `https://clockcrest.com/mcp`, listed in the official MCP registry as `com.clockcrest/time-tools`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find a time zone by place name** (`travel.time_tools_find_timezone.search`): Finds the IANA time zone of a city or country from its name (English, Arabic or local spelling) and returns the current local time there. Countries with several zones list each zone with its largest cities.
- **Search cities** (`travel.time_tools_search_city.search`): Searches about 34,000 world cities by name (any case, accents optional, Arabic and local names understood) and returns each match's country, IANA time zone, coordinates and population. Use the coordinates and zone with get_sunrise_sunset or get_prayer_times.
- **Month calendar** (`travel.time_tools_get_calendar.get`): A month as a grid of ISO weeks (Monday first) with ISO week numbers; with a country, its weekend days and public holidays are marked and the business days of the month are counted.
- **Moon phase** (`travel.time_tools_get_moon_phase.get`): Phase of the Moon (name, illuminated fraction, age in days) now or on a date, plus the times of the next new moon, first quarter, full moon and last quarter in UTC.
