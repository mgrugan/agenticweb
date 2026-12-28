# sidelined.ch

Who's out in the Swiss National League (ice hockey): injured, ill and suspended players, sourced

Hosted MCP server `https://mcp.sidelined.ch`, listed in the official MCP registry as `ch.sidelined/sidelined`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List the clubs** (`tools.sidelined_list_teams.get`): The 14 National League clubs, each with its slug, how many players are out right now (out), healthy scratches (scratches), players with the farm team or on loan (loans), when its sources were last read (checked_at), and its next National League game (next_game: date, home or away, opponent). Start here to compare clubs.
- **Search unavailable players** (`tools.sidelined_search_absences.search`): Unavailable players across the league in one call, optionally filtered by club, type and confidence. Without arguments: everyone out at all 14 clubs (use this instead of get_team_absences per club). For example all injured players (type "injury"), or everything only inferred from lineups (confidence "inferred"). A type without categories returns every entry of that type (type "loan": the players on loan).
- **Recent changes** (`tools.sidelined_get_recent_changes.get`): Players newly listed as out ("opened"), open entries with a new type, reason or suspension length, or off or back on the club's medical report while another source keeps them open ("updated", with changed, suspension and club_report), and players no longer listed ("closed", with closed_reason), newest first, from the last 14 days. Healthy scratches and loans are not included, except a player left out by the club (type healthy_scratch, confidence official) and an entry closed because he left the club (closed_reason left_club). Use next_cursor as cursor for older changes.
