# Taiwan Pet Adoption

Find shelter dogs and cats to adopt in Taiwan, with photos, shelter contacts and new-match alerts.

Hosted MCP server `https://app-api.cubelv.com/mcp/taiwan-pet-adoption`, listed in the official MCP registry as `com.cubelv/taiwan-pet-adoption`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find shelter animals** (`search.taiwan_pet_adoption_find_pets.search`): Finds dogs, cats and other animals open for adoption at public shelters in Taiwan by kind, size, age, sex, county, color or breed, with photos, how long each has waited and the shelter's contact details. Data comes from CubeLV's Taiwan open data service (https://cubelv.com/en/mcp/taiwan-pet-adoption/): each call names a method and passes its arguments in args.
- **List animal shelters** (`search.taiwan_pet_adoption_list_shelters.get`): Public animal shelters in Taiwan with address, phone number, map link and how many dogs and cats are open for adoption at each. Data comes from CubeLV's Taiwan open data service (https://cubelv.com/en/mcp/taiwan-pet-adoption/): each call names a method and passes its arguments in args.
