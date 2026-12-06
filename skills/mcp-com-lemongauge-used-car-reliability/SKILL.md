# LemonGauge: Used Car Reliability, VIN Decoder & TSB MCP

Used car engine reliability scores, NHTSA complaint rates, OEM TSBs, repair costs & VIN screening.

Hosted MCP server `https://lemongauge.com/mcp`, listed in the official MCP registry as `com.lemongauge/used-car-reliability`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **list_supported_vehicles** (`tools.used_car_reliability_list_supported_vehicles.get`): List all 42 supported 2015-2024 trucks, SUVs, crossovers, and cars with best/worst model years and URLs (Free $0.00).
- **search_defects_and_tsbs** (`tools.used_car_reliability_search_defects_and_tsbs.search`): Search factory defect hubs and OEM Technical Service Bulletins across 104 engines (e.g. '10R80', 'cam phaser', 'AFM lifter', '1.5T head gasket'). [Free: 15/day preview, then $0.01 USDC via x402]
