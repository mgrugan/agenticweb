# Charmed Giraffe

Find local events, venues, things to do, and itineraries in Charmed Giraffe cities.

Hosted MCP server `https://charmedgiraffe.com/api/agent/mcp`, listed in the official MCP registry as `com.charmedgiraffe/charmedgiraffe`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search events** (`search.charmedgiraffe_search_events.search`): Search dated (one_time/multi_day) events. Deterministic filters; returns up to 8 rows by default with total_matches and next_cursor. Permanent/undated experiences (Viator-style) are NOT included here — use list_things_to_do for those. Dates are ISO-8601; `start_date`/`end_date` are true UTC, `start_date_local`/`end_date_local` are the SAME instants pre-converted into the event's own city timezone (with UTC offset) — never derive one from the other yourself. An unresolvable `category` slug returns an EMPTY page, never every event.
- **List things to do** (`search.charmedgiraffe_list_things_to_do.get`): List permanent/undated experiences (event_type == 'permanent' — Viator-style bookable activities), ranked highest-value first (affiliate tier, then rating). Same compact row shape as search_events. An unresolvable `category` slug returns an EMPTY page. `lang`: most rows here are affiliate-sourced -- an affiliate provider not ToS-permitted to translate (all four live providers today) never has translated columns to resolve, so `lang` only ever returns that row's own supplied copy, never a machine translation of it.
- **Search venues** (`search.charmedgiraffe_search_venues.search`): Search active venues that clear the public content-completeness floor (a photo AND a description AND an address) — the SAME floor GET /venues applies; an incomplete venue is never returned here, not merely ranked lower. An unresolvable `category` slug returns an EMPTY page.
