# Chaiz MCP

Live vehicle warranty (service contract) quotes by VIN, plate, or make/model/year.

Hosted MCP server `https://mcp.chaiz.com/mcp`, listed in the official MCP registry as `com.chaiz/mcp`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **list_vehicle_makes** (`tools.mcp_list_vehicle_makes.get`): List the vehicle makes (manufacturers) Chaiz supports. Use this to map a user's make to its id before listing models.
