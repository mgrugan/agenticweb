# repairinfo

Repairability and durability data for EU devices from the official EPREL register

Hosted MCP server `https://www.repairinfo.app/mcp`, listed in the official MCP registry as `app.repairinfo/repairinfo`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search devices** (`data.repairinfo_search_devices.search`): Search smartphones, tablets, laptops, TVs, washing machines, dishwashers and vacuum cleaners by brand, sales name or model number. Returns repairability and durability score, EU repairability class, guaranteed update years and the link to the device page.
- **Best devices in a category** (`data.repairinfo_top_devices.get`): The most repairable and durable devices of a category, sorted by score. Optional filters: minimum guaranteed update years, user-replaceable battery, brand. Use this for questions like "which phone gets updates the longest" or "which tablets have a replaceable battery".
