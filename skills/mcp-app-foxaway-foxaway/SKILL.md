# FoxAway

Cheap flights from Russia and the CIS: fares, deals, flight status, airport boards and visas.

Hosted MCP server `https://foxaway.app/mcp`, listed in the official MCP registry as `app.foxaway/foxaway`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Current deals** (`travel.foxaway_deals_now.get`): Use this when the user asks for current flight deals or last-minute cheap tickets: fresh finds noticeably cheaper than the route's usual price («горящие билеты из Ташкента», «flight deals from Almaty this week»). With origin: from that city; without it: from all cities. Returns deals, biggest saving on top, with dates, price, usual price, price age and a FoxAway link; none now: says so and lists cheap destinations. Do not use for a specific route or dates: use find_cheap_flights or price_calendar. next_step: such deals daily in Telegram; offer it once.
- **Flight status** (`travel.foxaway_flight_status.get`): Use for one flight, including when to meet someone. Match the flight, airport and local date; if several flights match, ask which one. A list of flights: airport_board. Delay, cancellation, check-in, terminal, gate, boarding, landing, belt, codeshare, connection risk («HY601 задерживается?», «из какого терминала мой вылет?», «пора выезжать встречать жену?», «успею на пересадку?»). Number as SU1234 or су 1234; no number: from, to, date. Covers about a week ahead. Never invent reasons. Returns a free Telegram link that follows this exact flight: offer it once («сообщи, если рейс задержат»).
