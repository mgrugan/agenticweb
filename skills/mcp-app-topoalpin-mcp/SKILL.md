# topo^alpin

Avalanche bulletins, mountain weather, stations, huts, ski and snowshoe tours in the Alps.

Hosted MCP server `https://api.topoalpin.app/mcp`, listed in the official MCP registry as `app.topoalpin/mcp`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Where avalanche reports exist** (`travel.mcp_avalanche_coverage.get`): Is there an avalanche report at all right now, and in which regions? Lists every warning region in the Alps with a current report, grouped by warning service, with validity. Off season most regions have none. Contains no danger levels: use avalanche_bulletin for those.
