# Boutiqo European Boutique Hotels

Find small hotels in 60 European cities by verified amenities and calculate 2027 hotel city taxes.

Hosted MCP server `https://boutiqo.co/api/mcp`, listed in the official MCP registry as `co.boutiqo/europe-boutique-hotels`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Browse European boutique hotel cities** (`travel.europe_boutique_hote_list_european_cities.get`): Browse European cities in the hotel atlas. Optionally filter by European travel month (january to december). Returns stay counts, quietest mapped municipal quarters, airport transfer times, and clickable https://boutiqo.co/cities/* atlas URLs.
- **Search European boutique hotels** (`travel.europe_boutique_hote_search_european_boutique_hot.search`): Find small and boutique hotels in 60 European cities by what each hotel says of itself on its own website. must_have takes one or several of these: dogs and their fee, one room for a family of five, connecting rooms, a room for a wheelchair user or without stairs, a hot tub, sauna or pool of the room's own, an indoor or rooftop pool, parking and its price, adults only, a view from the room, the whole house for one party, a meeting room for a group. Also searches by city, over a whole country or region, by quiet quarter, or near a venue, sight or station. Include the traveler's dates and guests
- **Winter and New Year boutique hotels** (`travel.europe_boutique_hote_get_winter_new_year_boutique.get`): Find European winter hotels in 30 cities for New Year, ski trips by rail, saunas and winter sun. Use the dated hotel pages to check prices and availability with a booking site.
- **Ski and thermal spa weekends, winter 2027** (`travel.europe_boutique_hote_find_alpine_ski_spa_weekends.search`): Find European ski and thermal spa hotels for winter 2027 with rail access, pistes, bath rules, busy dates and booking links. Some towns include dated room counts for January and February. There is no live availability. With hotel_has it names the hotels in each place that list an indoor pool, ski-to-door access or a sauna, take adults only, or take pets.
- **Compare two European cities for a boutique stay** (`travel.europe_boutique_hote_compare_european_cities.get`): Compare two European cities side by side for a boutique hotel break using stay counts, quietest municipal quarters, primary airport transfer times, and best travel months.
