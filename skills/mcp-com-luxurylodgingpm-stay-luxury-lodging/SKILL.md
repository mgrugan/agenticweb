# EscapeStays by Luxury Lodging

Book vacation rentals direct: search homes, check live availability, get a real total.

Hosted MCP server `https://stay.luxurylodgingpm.com/mcp`, listed in the official MCP registry as `com.luxurylodgingpm.stay/luxury-lodging`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Luxury Lodging homes** (`media.luxury_lodging_search_properties.search`): Searches Luxury Lodging's directly bookable vacation rentals by destination, dates, group size, bedrooms and amenities. With dates, only homes confirmed available are returned, each with a stay total that includes cleaning, fees and taxes; nightly rates exclude them. When present, stay_total_rate_plan identifies the rate priced by the total. Interchangeable units of the same type are returned once, with every unit's id listed in `similar_units` so any of them can still be quoted and booked; `limit` counts those results, while `total_matching` counts the individual homes confirmed available. A 
- **List destinations** (`media.luxury_lodging_list_markets.get`): Every city where Luxury Lodging has directly bookable homes, with the state or region, the country, how many homes and the largest group each can sleep. Counts are given for the city alone and for the wider area a search covers, split into whole homes and rooms. It shows whether a destination is covered, including when a guest has not named a place.
