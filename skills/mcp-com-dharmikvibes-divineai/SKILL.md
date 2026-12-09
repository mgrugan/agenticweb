# DivineAI

Hindu panchang for 50+ cities, verified festival dates and vrat days from DivineAI. No prices.

Hosted MCP server `https://divineai-mcp.dharmikvibes.com/divineai`, listed in the official MCP registry as `com.dharmikvibes/divineai`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Festival dates** (`tools.divineai_get_festival_dates.get`): Hindu festivals, vrats and observances between two dates, soonest first, from DharmikVibes' verified festival calendar, including multi-day festivals such as Navratri with their end date. A date is given only when it has been checked against an independent official or temple source; festivals still being checked are listed separately with no date.
- **Vrat dates** (`tools.divineai_get_vrat_guide.get`): Which vrats (fasts) fall on which dates: Ekadashi, Pradosh, Purnima, Amavasya, Karwa Chauth and others, with the deity, from DharmikVibes' verified festival calendar and DivineAI's vrat list. How a vrat is kept is included only once a scholar has checked that text.
- **Pujas you can book** (`tools.divineai_search_pujas.search`): DharmikVibes' bookable pujas that are listed right now: title, temple, place, open dates, time slots, languages, and the dharmikvibes.com page where it is booked. The price appears only as listed on the website; this tool never works one out. It books nothing.
- **Temples and darshan** (`tools.divineai_search_darshan.search`): Temples DharmikVibes lists for darshan and puja: place, facilities, the temple's own listed hours and the pujas currently bookable there. Darshan timings are not verified by DharmikVibes; check with the temple. VIP darshan is arranged by the DharmikVibes team on request. It books nothing.
