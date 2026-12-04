# Pirate Skills

Growth marketing and vibe coding: search the codices, find and join events, see the passes.

Hosted MCP server `https://pirateskills.com/mcp`, listed in the official MCP registry as `com.pirateskills/pirateskills`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **list_events** (`search.pirateskills_list_events.get`): Upcoming Pirate Skills events, soonest first by date, with a link to each event page (a Forge session links the Forge page, where the seat is sold) and, for a signed-in person, whether they are registered. A Forge cohort appears only as its start – the first session of its Build or Grow part; its weekly sessions are never listed here. Present them in that date order, and give each event its one line from `about` – what it is and who it is for – so the person knows what they are looking at (an event without `about` is a one-off; its subtitle says it). When the person asks about their own Forge 
- **get_offers** (`search.pirateskills_get_offers.get`): What Pirate Skills sells right now, with prices, read live (only what is on sale appears, and only what create_checkout sells): the Pirate Pass and the Forge Pass (monthly, prices before VAT; the Pirate Pass with a three-month minimum, the Forge Pass with no minimum term), which replace the Pirate Forge tiers (those are listed only until the passes are on sale), and a Captain on Deck session with Ben (the price is per session; up to 10 in one checkout) while it is on sale – each bought with create_checkout. `priceText` is the price to quote: euros, plus US dollars once a dollar price is set (b
