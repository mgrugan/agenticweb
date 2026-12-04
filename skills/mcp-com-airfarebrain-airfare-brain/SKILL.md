# Airfare Brain

True cost of flight extras (bags, seats, fees) on 47 airlines, plus live fares with your bags added.

Hosted MCP server `https://airfarebrain.com/mcp`, listed in the official MCP registry as `com.airfarebrain/airfare-brain`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get capabilities** (`travel.airfare_brain_get_capabilities.get`): What Airfare Brain covers: airlines, how fees are researched and dated, what it does NOT do (no booking inside the chat), and what car hire at the destination airport typically costs.
- **List airlines** (`travel.airfare_brain_list_airlines.get`): List every airline with a fee table: name, IATA code, the date its fees were checked, and its page.
