# Game Day Weather

NFL game-window weather calls: FLAG, WATCH, CLEAR, or DOME.

Hosted MCP server `https://gamedayweather.app/mcp`, listed in the official MCP registry as `app.gamedayweather/gdw`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Week board** (`travel.gdw_get_week_board.get`): Use when you need the full public board for one NFL week (regular season weeks 1 to 18). Returns every game, including the published call, note, chip, hours, and roof. Pass weekId (YYYY-wNN) or omit it for the current week, the same week as the homepage. After the last Week 18 kickoff window the current week stays on 18.
- **FLAG and WATCH** (`travel.gdw_get_flags.get`): Use when you need every game whose published call is FLAG or WATCH, including domes. Optional weekId; omit it for the current week. Returns those games. For an outdoor kick-time checklist before Sunday lock, use get_sunday_lock_sheet.
- **Sunday lock sheet** (`travel.gdw_get_sunday_lock_sheet.get`): Use before Sunday lock for a kick-time checklist of outdoor weather games that need a look. Prefer this over get_flags when the user wants that checklist. Optional weekId (YYYY-wNN); omit it for the current week. Returns FLAG and WATCH games whose roof is outdoor, or retractable and confirmed open, sorted by kickoff. Skips DOME, CLEAR, and closed or fixed roofs. Each game includes matchup, call, confidence, kickoff time, a one-sentence why, and the game page URL.
- **Report card** (`travel.gdw_get_report_card.get`): Use when you need a published Sideline report card, the same cards as /report-cards. Optional week (1 to 18) or weekId (YYYY-wNN). Omit both for the newest published card. Returns that card and the season-to-date totals. Grades are historical. For the live weather call, use get_game.
