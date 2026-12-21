# ar.com.muovi/mcp-server

MCP server for Muovi, Argentina's trust-first local services marketplace: find pros, draft tasks.

Hosted MCP server `https://mcp.muovi.com.ar/`, listed in the official MCP registry as `ar.com.muovi/mcp-server`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List services** (`shopping.mcp_server_muovi_list_services.get`): List every service category Muovi supports in Argentina — home trades (electricidad, plomería, gas, pintura, carpintería, cerrajería, albañilería, herrería, techista), limpieza, jardinería, aire acondicionado, and moving/hauling: mudanzas (movers) and fletes (light freight/hauling). Every listed professional is identity-verified and reviewed, with on-platform payment and dispute resolution. Each entry has a stable `slug` (used as the `service` parameter on `muovi_search_professionals` and `muovi_create_task_link`), a human-readable `name`, an optional description, and a `requires_matricula` fl
- **List cities** (`shopping.mcp_server_muovi_list_cities.get`): List the Argentine cities whose barrios `muovi_search_professionals` covers, with active neighborhoods nested under each, and, under `places`, the Argentine cities and localities it also searches. Each city has a stable `slug` (used as the `city` parameter on `muovi_search_professionals`) and a human-readable `name`. Each neighborhood has its own `slug` (used as the `neighborhood` parameter on `muovi_search_professionals`). Each place has a `slug` (used as the `place` parameter on `muovi_search_professionals`), a `name`, a `kind` and a `province`. Call this when you need to resolve a user's lo
