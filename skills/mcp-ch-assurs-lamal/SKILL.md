# Assurs LAMal comparator

Swiss LAMal premium comparison (OFSP 2027), single or household; consented offer requests to SPI.

Hosted MCP server `https://api.assurs.ch/mcp`, listed in the official MCP registry as `ch.assurs/lamal`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Tariff year, rules and data source** (`tools.lamal_get_lamal_metadata.get`): Returns the tariff year in force, the model categories, the deductibles allowed for adults and children, the data source with its date of validation, the dates for changing insurer, and whether contact requests can be sent today. Read-only.
- **Published customer programmes** (`tools.lamal_get_active_customer_rewards.get`): Returns the customer programmes published by Swiss Premium Insurance, with their status, conditions and terms. The list is empty when no programme is active. Read-only.
