# Афиша Вшаге (Vshage Events)

City events guide across Russia (Moscow, SPb, 18+ cities): concerts, meetups and evening outings.

Hosted MCP server `https://api.vshage.app/mcp`, listed in the official MCP registry as `app.vshage/afisha`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find events** (`tools.afisha_find_events.search`): Find upcoming public events (Vshage afisha) by city, date, price, category and audience. Returns compact cards: ref, title, start (Moscow time), place, price, category, a one-line summary and the afisha url. Nearest first. Filters combine with AND; categories combine with OR. Give at most one of when, date, or date_from/date_to. Without a date filter the board covers roughly the next two months.
- **List filters** (`tools.afisha_list_filters.get`): Show what the afisha holds right now: event counts for today, tomorrow, weekend and week, free events, each category and each audience, plus the accepted city codes. Use it to pick filters that are not empty.
