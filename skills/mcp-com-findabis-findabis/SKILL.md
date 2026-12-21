# Findabis

Public directory of UK medical cannabis clinics, pharmacies, products and strains.

Hosted MCP server `https://findabis.com/api/mcp`, listed in the official MCP registry as `com.findabis/findabis`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find medical cannabis clinics** (`search.findabis_find_clinics.search`): Find UK clinics that prescribe cannabis-based medicines, nearest first with `near`, filtered by condition, consultation type, CQC rating, fee or patient type. Returns fees, year-one cost and CQC rating; not doctors (free times: find_appointments). Example: {"near":"Leeds","consultationType":"ONLINE"}
- **Find dispensing pharmacies** (`search.findabis_find_pharmacies.search`): Find UK pharmacies that dispense a clinic's prescription, nearest first with `near`, filtered by delivery, collection or rating. Never stock or medicine prices. Example: {"near":"M1 1AE","delivers":true}
- **Find medical cannabis products** (`search.findabis_find_products.search`): Find cannabis-based medicines on the UK market by name, brand, strain or dose form, with THC/CBD and the latest public price. Never stock, pack sizes on offer or per-pharmacy prices. Example: {"query":"Pink Kush","category":"FLOWER"}
- **Find cannabis strains** (`search.findabis_find_strains.search`): Find strain profiles by name or genetics, with THC/CBD ranges. No effects or medical uses are published. Example: {"genetics":"Hybrid"}
- **Find medical cannabis brands** (`search.findabis_find_brands.search`): Find the brands that make cannabis-based medicines, by name or dose form, with their listed product counts. Example: {"query":"Tilray"}
- **Find medical cannabis suppliers** (`search.findabis_find_suppliers.search`): Find the cultivators, importers, manufacturers, packagers and distributors behind UK products, by name, role or country, with product counts. Never stock or wholesale prices. Example: {"type":"CULTIVATOR"}
