# Clean Air Caliber Commercial Air Purification MCP

Search HEPA/VOC air purifiers and dehumidifiers, calculate 4-ACH CFM sizing, and compare specs.

Hosted MCP server `https://mcp.cleanaircaliber.com/mcp`, listed in the official MCP registry as `com.cleanaircaliber.mcp/catalog`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Clean Air Caliber Catalog** (`search.catalog_search_air_purifiers.search`): Search 249+ active Clean Air Caliber products (303 variants): deep-bed carbon & HEPA purifiers, AlorAir crawlspace/commercial dehumidifiers, HEPA air scrubbers, ventilation fans, air movers, filters, and IAQ lab tests.
- **Air Purifier & HEPA Scrubber 4-ACH / CFM Sizing Engine** (`search.catalog_calculate_4ach_cfm.get`): Compute room cubic-foot volume, required 4-ACH / 8-ACH airflow CFM, and deep-bed activated carbon or HEPA air scrubber specs for wildfire smoke, VOCs, formaldehyde, MCS, mold, salons, or restoration, ranking verified SKUs.
- **Commercial, Crawlspace & Restoration Dehumidifier Sizing Engine** (`search.catalog_size_commercial_dehumidifier.get`): Calculate target AHAM pints-per-day (PPD) moisture load from area/volume, environment (crawlspace, basement, water_damage_restoration, commercial_warehouse, whole_house), moisture class, and condensate pump requirement, matching real AlorAir SKUs.
- **Match Compatible Replacement HEPA, Carbon & MERV-10 Filters** (`search.catalog_match_air_replacement_filter.get`): Find verified replacement HEPA filters, deep-bed carbon canisters, and MERV-10 pre-filters by unit SKU/handle, brand (AlorAir, Airpura, AllerAir, Austin Air), or model (HEPA 550, Max 770, V700, Pro 6).
- **Get Clean Air Caliber Shipping, Return, Warranty & Sizing FAQ** (`search.catalog_get_air_policies_and_faq.get`): Read shipping, 30-day returns, sealing rules, CLEAN5 discounts and sizing guidance.
