# HutPass

Read-only Alta Via 1 hut availability: huts in route order, nightly status, booking seasons.

Hosted MCP server `https://hutpass.com/mcp`, listed in the official MCP registry as `com.hutpass/hutpass`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List Alta Via 1 huts** (`tools.hutpass_list_huts.get`): List the Alta Via 1 huts in route order with id, name, altitude, booking link and availabilityMode (count: publishes bed counts; binary: bookable or not only; none: no calendar). Call it first to get the hut ids that get_availability returns.
