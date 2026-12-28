# Feivora Travel Facts

Phone eSIM support, plugs, EU roaming, time zones, trip data needs, route globe, live eSIM prices.

Hosted MCP server `https://esim.feivora.com/mcp`, listed in the official MCP registry as `com.feivora.esim/travel-facts`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Local time and time difference** (`travel.travel_facts_time_difference.get`): Current local time in a place, the difference to a second place, and the hours when both are awake (08:00 to 22:00).
- **How much mobile data for a trip?** (`travel.travel_facts_estimate_data.get`): Estimates the mobile data a trip needs, from published operator averages per activity plus 20% headroom. It is an estimate, not a measurement.
