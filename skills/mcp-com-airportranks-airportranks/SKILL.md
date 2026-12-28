# Airport Ranks

US airport delays, cancellations and fares from federal records, plus airline bag size limits.

Hosted MCP server `https://airportranks.com/mcp`, listed in the official MCP registry as `com.airportranks/airportranks`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find an airport** (`travel.airportranks_search_airports.search`): Find U.S. commercial airports by name, city, state or code. Use it to get a code, or when a city has several airports. To sort by a measure, use rank_airports.
- **Rank airports with filters** (`travel.airportranks_rank_airports.get`): Rank U.S. airports by one measure, everywhere or in one state, and by size. Good for "most delayed big airports" or "cheapest airports in Texas".
- **Bags that fit an airline** (`travel.airportranks_find_bags.search`): Finds carry-ons, backpacks and personal items whose maker's stated size is within the limit on every airline you name. Largest first, or lightest first. Facts from makers' pages: size, wheels counted or not, weight, liters, price on the day read.
- **Statistics on flight delays and cancellations** (`travel.airportranks_flight_delay_statistics.get`): Checked numbers on U.S. flight delays and cancellations to cite in an article or an answer: how many flights are late or canceled, the worst airports, airlines, months, hours and days, causes, cost, traveler surveys and federal rules. Each has who measured it, the period, the sample and a link to the origin.
- **One statistic with its full breakdown** (`travel.airportranks_statistic_table.get`): The answer to one common question, with the table behind it: how many flights a day the U.S. has (by month), how many people fly per day (by month), what a domestic flight costs one way (by distance), each airline's share of flights (by airport), or how much a carry-on suitcase weighs (by maker). Each has the period, the sample, how it was counted and a page to cite.
