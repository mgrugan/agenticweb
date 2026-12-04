# Milésima

Formula 1 data to the thousandth: live season, results, standings, drivers and history since 1950.

Hosted MCP server `https://milesima.profblu.com/mcp`, listed in the official MCP registry as `com.profblu.milesima/milesima`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Next Formula 1 session** (`data.milesima_get_next_session.get`): What is on now or next in Formula 1: the live or next session (Grand Prix, round, circuit, start time in UTC and status), the latest result and the championship leaders (or the champions in the off-season), with the canonical Milésima page of each. Responds in the requested language (lang: es, en, it).
- **Formula 1 championship standings** (`data.milesima_get_standings.get`): The drivers' or constructors' championship of a season (1950 onwards; constructors from 1958): position, points, gap to the leader, wins and podiums, how the title stands and, for constructors, the points of each driver. Optionally as it stood after a given round. Responds in the requested language (lang: es, en, it).
- **Formula 1 season calendar** (`data.milesima_get_calendar.get`): Every round of a Formula 1 season (1950 onwards): Grand Prix, circuit and city, weekend dates, race start time in UTC, sprint weekends, cancelled rounds and the winner of each race already run. Responds in the requested language (lang: es, en, it).
- **Search Milésima** (`data.milesima_search.search`): Searches Milésima's Formula 1 data since 1950 for drivers, teams, circuits, seasons and Grands Prix by name, without accents or capitals, and returns each match with a line of context and its page. Use it when you are not sure of a name. Responds in the requested language (lang: es, en, it).
