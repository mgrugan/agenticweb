# Gökhan Turhan — site and estate APIs

Read-only: Gökhan Turhan's journal, CV, products, links, works, plus estate API status and data.

Hosted MCP server `https://api.gokhanturhan.com/mcp`, listed in the official MCP registry as `com.gokhanturhan/estate`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **list_estate_apis** (`developer.estate_list_estate_apis.get`): List the estate API catalog from GET /apis.json (slug, status, payments, endpoints, docs, rails).
- **get_site_collection** (`developer.estate_get_site_collection.get`): Fetch a public site collection from GET /api/site/{collection}.json (index, journal, cv, products, about, links, publishing, pages). Long lists are trimmed; journal bodies are omitted unless include_body is true.
- **get_health** (`developer.estate_get_health.get`): Fetch health for a rail: GET /{service}/health (ishtar, curb, plaintext, numetal, status).
- **get_status_report** (`developer.estate_get_status_report.get`): Fetch the estate status snapshot from GET /status/status.json (up/degraded/down counts and groups).
- **get_numetal_fees** (`developer.estate_get_numetal_fees.get`): Fetch Numetal fee data (token snapshot) or events (buyback/burn list) from GET /numetal/fees/{resource}.
- **get_plaintext** (`developer.estate_get_plaintext.get`): Read the plaintext board: GET /plaintext/api/v1/board, /quote, or /notice/{notice_id}. Reading is free.
