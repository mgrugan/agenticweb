# Aquarist Atlas

Research-grade freshwater fish facts: care ranges, IUCN and CARES status, names, water bodies.

Hosted MCP server `https://mcp.aquaristatlas.com/`, listed in the official MCP registry as `com.aquaristatlas/atlas`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Aquarist Atlas species** (`tools.atlas_search_species.search`): Search the atlas's 16,000+ freshwater fish species pages by scientific name, common name, synonym, or L/C/CW number. Returns matching species with their page URLs.
- **Get species care facts** (`tools.atlas_get_species_facts.get`): Care and identity facts for one freshwater fish species: max size, temperature and pH range, diet, breeding, IUCN and CARES status, distribution, and the canonical article URL. Accepts a scientific name, common name, or atlas slug.
- **Get water-body profile** (`tools.atlas_get_water_profile.get`): Profile of a curated natural water body (Rift lakes, crater lakes, rivers): type, region, depth, measured surface conditions (temperature, pH, conductivity), and its atlas URL.
- **List fish recorded in a water body or ecoregion** (`tools.atlas_list_fish_by_water.get`): The fish species the atlas has occurrence records for in a freshwater ecoregion or water body (e.g. Lake Malawi, Xingu, Mekong), with IUCN status and page URLs. Coverage is the atlas's occurrence-mapped records — today that means cichlids; other families are searchable via search_species.
- **Check CARES conservation-priority status** (`tools.atlas_check_cares_status.get`): Whether a species is on the CARES conservation-priority list (hobbyist species-preservation program), per the atlas's matched roster.
- **Search Aquarist Atlas (citable results)** (`tools.atlas_search.search`): Search Aquarist Atlas species pages and curated water bodies by scientific name, common name, synonym, L/C/CW number, or lake/river name. Returns ids for the fetch tool and canonical page URLs for citation.
