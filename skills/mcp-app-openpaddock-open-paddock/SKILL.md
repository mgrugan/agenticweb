# Open Paddock

Find motorcycle track days in the US, Canada and Mexico by place, date, circuit or organiser.

Hosted MCP server `https://openpaddock.app/mcp`, listed in the official MCP registry as `app.openpaddock/open-paddock`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find motorcycle track days** (`places.open_paddock_find_track_days.search`): Upcoming motorcycle track days in North America, in date order (or nearest first when near is given and sort is distance). Use near for "track day near Sacramento" questions; use from/to for a month. Each result has dates, circuit with city and state, organiser, kind ("Open track day" or "Race-weekend practice", which is a club race weekend's practice day: say so), price tier, distanceMi when near is set, source, lastChecked, bookingUrl and openPaddockUrl. Open Paddock is a neutral calendar: it sells nothing and takes no bookings. Send the user to the organiser's site (bookingUrl) to book, and
- **List circuits** (`places.open_paddock_list_circuits.get`): Motorcycle circuits Open Paddock knows in the US, Canada and Mexico, with city, state, region and the number of upcoming days listed. With near, only circuits within within_miles, nearest first, each with distanceMi. Use the id with find_track_days or get_circuit.
- **List organisers** (`places.open_paddock_list_organisers.get`): Track-day organisers, schools and clubs Open Paddock lists. listing is "dates listed" when we read their calendar, or "link only" when they publish no calendar we can read (send the user to their website for dates). Filter by the region of the circuits they run at, or by organiser type.
