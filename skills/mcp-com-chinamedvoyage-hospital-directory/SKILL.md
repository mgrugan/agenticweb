# China Med Voyage — verified hospital directory

Search 108 verified Chinese hospitals by city, specialty and insurance direct billing. Read-only.

Hosted MCP server `https://www.chinamedvoyage.com/mcp`, listed in the official MCP registry as `com.chinamedvoyage/hospital-directory`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search verified Chinese hospitals** (`search.hospital_directory_search_hospitals.search`): Search 108 verified Chinese hospitals that accept international patients. Filter by city, specialty and insurance direct-billing. Returns names (EN/ZH), departments, insurance tier and the public guide URL for each hospital. Medical care is provided by hospitals; China Med Voyage is a booking/interpreting concierge, not a medical provider.
- **List covered cities and hospital counts** (`search.hospital_directory_list_cities.get`): List the 14 covered Chinese cities with hospital counts and how many support international insurance direct billing. Beijing has the densest network (33 hospitals).
- **Get concierge service scope and fees** (`search.hospital_directory_get_service_info.get`): What China Med Voyage does and charges: medical concierge (appointments, interpreting, accompaniment, paperwork), NOT a hospital. Published service-fee packages in USD; hospital fees are paid by patients directly to hospitals. Returns package summary and links to pricing/FAQ pages.
