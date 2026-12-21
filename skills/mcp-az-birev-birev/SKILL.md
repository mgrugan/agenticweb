# Birev

Search real estate ads in Azerbaijan on Birev: flats, houses, rent, sale, prices by district.

Hosted MCP server `https://birev.az/mcp`, listed in the official MCP registry as `az.birev/birev`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search listings** (`search.birev_search_listings.search`): Search the live real estate listings on Birev (birev.az), a property site in Azerbaijan: flats, houses and villas, offices, garages, land and commercial property for sale, for monthly rent or for daily rent, in Baku and every other city of Azerbaijan. Returns up to 10 listings a page (newest first unless sorted by price; paid promotion never changes the order) with price in AZN, rooms, area, floor, place, nearest metro, photo and the link to each listing, plus the total and a link to the same search on birev.az. Every parameter is optional. Use this when the user wants to find, rent or buy pro
- **Property prices** (`search.birev_get_prices.get`): Current property prices in Azerbaijan from the live listings on Birev (birev.az): the median price and median price per m² in AZN, for sale and for rent, by property kind (flats, new and old buildings, houses, land, offices), for a city or for one of its rayons (districts) or metro stations. For a city it also gives flat prices by rayon and by metro station. Use this for questions like "how much does a 2-room flat cost in Yasamal" or "average rent in Baku".
- **Search residential complexes** (`search.birev_search_complexes.search`): Find residential complexes (new-build housing projects, "yaşayış kompleksi", ЖК) in Azerbaijan on Birev (birev.az): developer, place, nearest metro, stage and handover date, floors, number of flats, how many flats are on sale there and from what price, and the link to each complex's page. Search by name or developer, by place, or by stage. Every parameter is optional.
