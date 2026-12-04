# RentalHunter

Filter-first rental search for India and Southeast Asian cities.

Hosted MCP server `https://rentalhunter.co/mcp`, listed in the official MCP registry as `co.rentalhunter/rentalhunter`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Check RentalHunter is reachable** (`search.rentalhunter_ping.get`): Checks that the RentalHunter connector can reach its inventory. Returns ok, the public hunt URL, and the privacy, terms, and support links.
- **List cities and currencies** (`search.rentalhunter_list_cities.get`): Lists cities on RentalHunter, each city's budget currency, stay lengths, and the live USD rates.
- **Search rentals** (`search.rentalhunter_search_rentals.search`): Searches RentalHunter inventory by city, locality, stay length, budget, and must-haves the seeker named. Set furnished true only when the seeker explicitly asks for furnished. Omit it for any furnishing. Locality is exact: Baner does not include Hinjewadi. Returns matching homes with local-currency rent, stay fit, furnishing (furnished, semi-furnished, unfurnished, or not specified), deposit, lock-in, verification, freshness, and a listing link. An empty result means nothing matched. The summary mentions furnished only when that filter was applied. Does not return image bytes.
- **Search PG / co-living** (`search.rentalhunter_search_pg.search`): Searches PG (paying guest), hostel and co-living beds by city and area. Use for queries mentioning PG, paying guest, hostel, co-living, sharing, a bed, or boys/girls accommodation. Rent is per bed per month. Locality is exact. Returns PGs with room types, per-bed rent, meals, gender, move-in costs and a listing link. An empty result means nothing matched.
- **Check hunt details and search** (`search.rentalhunter_guided_rental_questionnaire.get`): Reports which hunt fields are still missing. When city, stay length, and budget are present, searches inventory. Does not save an alert or collect an email.
