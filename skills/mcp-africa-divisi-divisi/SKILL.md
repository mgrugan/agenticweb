# Divisi

Farm, trade and learn together: what to plant and when, what ails a crop, prices near you.

Hosted MCP server `https://divisi.africa/mcp`, listed in the official MCP registry as `africa.divisi/divisi`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find farming events** (`tools.divisi_find_events.search`): Upcoming field days, trainings and meetups, soonest first: near a town, district (within `radius_km`, at most 200), or online. `search` matches a topic or title. Pages of 20.
- **Search the market** (`tools.divisi_search_market.search`): Find Market listings: produce and inputs for sale (`kind` SALE) or what people want to buy (WANTED), near a town or district (within `radius_km`, at most 100). Prices are per unit as listed, with the usual local range beside them where Divisi has one, and each seller's rating and orders handed over, so a buyer can judge the price and the seller. Pages of 20.
- **Find an expert** (`tools.divisi_find_experts.search`): Verified agronomists, vets and advisers on Divisi, best first: who they are, what they know, where they are, whether they visit farms near the place, and what a call or a farm visit costs. `crop` keeps those who know it; give a town or district (a signed-in person's own farm by default). `name` matches their name. Pages of 10.
