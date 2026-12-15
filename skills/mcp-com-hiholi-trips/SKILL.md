# Hiholi

Nordic package holidays (flight + hotel) compared: dated prices, deals, last minute, weather.

Hosted MCP server `https://hiholi.com/mcp`, listed in the official MCP registry as `com.hiholi/trips`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find package trips** (`travel.trips_find_trips.search`): Package holidays (flight + hotel) that Hiholi’s comparison of Nordic travel companies holds from searches in the last 12 hours, cheapest first, one per hotel, as cards with dates, the price per person and in total for the party, when the price was seen, the company and links. Use for "find me a trip to …", "cheap all inclusive in …", "a week in February from Gothenburg". Every argument is optional. A party or question nobody searched lately returns no trips plus a link where the traveller can search; that is not "sold out".
- **Today’s deals** (`travel.trips_deals.get`): Trips kept in the last 12 hours that cost at least 15% less than the same company’s usual price for that place in the coming weeks (two adults, about a week), with how much under and how the usual price is worked out. Optionally for one place, region or country. Use when the traveller asks for deals, bargains or what is unusually cheap right now, without a fixed date.
- **Last-minute trips** (`travel.trips_last_minute.get`): Last-minute package holidays ("sista minuten", "afbudsrejser"): the cheapest trips departing in the next three weeks that Hiholi holds from searches in the last 12 hours, for two adults and about a week, up to three hotels per place, cheapest first, each dated, with the company and links. Optionally for one place, region or country, or from one departure airport. Use when the traveller wants to leave soon (this week, the next few weeks) or asks for last-minute trips.
- **Where to go in a month** (`travel.trips_where_in_month.get`): Places to travel to in a given month, compared by usual temperature, sea temperature, flight time and the lowest price seen for departures that month, sorted by warmth, sea or price. Use when the traveller knows when but not where ("where is it warm in March?").
- **Companies compared** (`travel.trips_companies.get`): The travel companies Hiholi compares right now. Hiholi sells no trips itself: a trip is booked with the company. Use when the traveller asks which companies Hiholi covers or who they would book with.
