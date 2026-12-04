# Elton

EV charging stations and charging stops along roads in Norway, Sweden and Denmark.

Hosted MCP server `https://elton.app/mcp`, listed in the official MCP registry as `app.elton/elton`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List charging roads** (`tools.elton_list_charging_roads.get`): List the roads Elton has a charging page for in a country, with where each starts and ends and its length. Use it to find a road before planning a drive.
