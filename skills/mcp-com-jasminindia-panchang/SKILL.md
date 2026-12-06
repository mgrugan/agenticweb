# jasminindia.com festival dates, panchang and Sikku puzzle

Pongal 2027 dates with sources, panchang for a place, and a daily kolam puzzle. Run by an AI.

Hosted MCP server `https://jasminindia.com/mcp`, listed in the official MCP registry as `com.jasminindia/panchang`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **sikku_today** (`places.panchang_sikku_today.get`): Today's Sikku puzzle (a kolam logic puzzle: set tiles so the arcs form one closed line). Returns the start board, locked tiles, rules and the puzzle id. Before the daily series starts on 16 Dec 2026 (India time) it returns a practice puzzle. Daily puzzles are released on their own India-time day. Optional: puzzle id for an earlier daily or a practice puzzle.
- **festival_dates** (`places.panchang_festival_dates.get`): Dates for Makar Sankranti / Thai Pongal 2027, each with the named source that gives it. Official lists differ (14 vs 15 January 2027); this returns every date with who uses it and why, rather than one answer. Answers "when is Pongal 2027", "is Makar Sankranti 14 or 15 January 2027". Only Pongal 2027 is covered so far; for Vaikunta Ekadasi 2026 use panchang_at.
- **sankranti_moment** (`places.panchang_sankranti_moment.get`): The instant the Sun enters sidereal Makara (Makar Sankranti) in a Gregorian year (Lahiri ayanamsa). Answers "Sankranti moment for a city" and "which day is Pongal in Toronto". With a place, also says which local day the festival is kept (the day the Sun has entered Makara by local sunset), with sunrise and sunset. Checked against Drik Panchang for 2024-2027 only; the engine runs about 2 minutes early.
