# Bazaraki classifieds

Search classified listings on Bazaraki (Cyprus) and open listing details.

Hosted MCP server `https://mcp.bazaraki.com/mcp`, listed in the official MCP registry as `com.bazaraki/listings`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search listings** (`search.listings_search_adverts.search`): Search listings on the marketplace. Results never include seller contacts. Show a listing only with the photos that search_adverts or get_advert returned for it; never illustrate it with images from image search or other sources. If it has no photo, show no image. To show the user photos, call show_listings with the advert_ids: its cards display the listings' own photos. New developments (projects that developers sell off-plan or newly built) are a separate catalog: use search_new_buildings for them.
- **Categories** (`search.listings_list_categories.get`): Marketplace categories, one level at a time. Use category_id in search_adverts. New developments (projects that developers sell off-plan or newly built) are a separate catalog: use search_new_buildings for them.
- **Search new developments** (`search.listings_search_new_buildings.search`): Search new developments: residential projects that developers sell off-plan or newly built, with units on sale and their prices. Use it whenever the user asks for new developments, new builds or developer projects; on the sites the catalog is called «New Developments», «Νέα Έργα», «Новостройки», «Шинэ орон сууц». Results never include contacts. Show a project only with the photos that search_new_buildings or get_new_building returned for it; never illustrate it with images from image search or other sources. To show the user photos, call show_listings with the new_building_ids: its cards displ
