# Foundry Padel

Portland padel club: courts, free times, prices, open matches and events. Books via Playtomic.

Hosted MCP server `https://api.foundrypadel.com/public-mcp`, listed in the official MCP registry as `com.foundrypadel/padel-club`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **club_info** (`tools.padel_club_club_info.get`): Foundry Padel's address, website, opening hours, how booking works, and the club's published policies and answers (cancellations, memberships, equipment and so on). These facts are the club's own words: quote them, do not add rules they do not state.
- **courts** (`tools.padel_club_courts.get`): The club's padel courts and the booking lengths each takes (minutes).
- **court_availability** (`tools.padel_club_court_availability.get`): Free court times on one day, court by court, for a booking of `duration` minutes (60, 90 or 120), with the non-member price of the whole court and of one player's quarter. Optional from_time / to_time (HH:MM) narrow the START times. Read from the club's live schedule, cached up to a minute; book_court checks a slot again before giving a link.
- **court_prices** (`tools.padel_club_court_prices.get`): What a court costs a non-member on a day: for one start `time` (HH:MM), or, without a time, the day's price windows. Whole-court price and one player's quarter (four players share a court). Members pay less at some hours or play free; club_info has the club's own description of its memberships.
- **open_matches** (`tools.padel_club_open_matches.get`): Public open matches at the club that still have a place: date, time, court, the host's level range (Playtomic levels 0 to 7), how many are in, places left, the non-member price of one place, and the Playtomic link to join. No player names. A level filter keeps matches whose range overlaps it, and those with no level set. to_date defaults to 14 days after from_date (at most 30 days from today).
- **upcoming_events** (`tools.padel_club_upcoming_events.get`): Public tournaments, socials and clinics: name, kind, date and time, level range, non-member price, places left and the Playtomic link to sign up (sign-up and payment happen there). Events not yet released to the public are not listed. to_date defaults to 14 days after from_date (at most 30 days from today).
