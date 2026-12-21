# AttributionRepair Ad-to-CRM Tracking MCP

Diagnose Google Ads Data Manager API errors, HubSpot/Salesforce OCT, Meta CAPI, and sGTM costs.

Hosted MCP server `https://attributionrepair.com/mcp`, listed in the official MCP registry as `com.attributionrepair/mcp`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Validate Offline Conversion OCT Payload** (`developer.mcp_validate_oct_payload.get`): Validates a CRM offline conversion event JSON row against 2026 Google Ads Data Manager API / OCT and Meta CAPI specs (90-day GCLID expiration, gclid/gbraid collision guard, ISO timezone offset, order_id deduplication, E.164 phone, and SHA-256 normalization).
