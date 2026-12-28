# FirmwareIndex – Samsung firmware

Newest Samsung Galaxy firmware per model and region, security support end, build lookup. Read-only.

Hosted MCP server `https://firmwareindex.com/mcp`, listed in the official MCP registry as `com.firmwareindex/samsung-firmware`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find a Samsung model** (`search.samsung_firmware_find_model.search`): Search Samsung Galaxy phones, tablets and watches by name or partial model number (for example 'Galaxy S24 Ultra' or 'A556'). Returns model numbers with their FirmwareIndex page.
- **List regions** (`search.samsung_firmware_list_regions.get`): List Samsung region (CSC) codes with country or carrier name. With a model: the regions that model has firmware for, with the newest build in each. Use it to turn a country into a region code for latest_in_region.
- **List models** (`search.samsung_firmware_list_models.get`): List Samsung models by category and state of security support, the model with the most recent build first. Page with offset. To look up one device by name use find_model.
