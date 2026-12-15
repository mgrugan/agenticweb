# Geocoding, time zone and weather forecast

Worldwide geocoding and weather for agents: geocode, reverse, timezone, forecast, US alerts. x402

Hosted MCP server `https://agent-geo-production.up.railway.app/mcp`, listed in the official MCP registry as `app.railway.up.agent-geo-production/agent-geo`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Geocode a place name to coordinates** (`travel.agent_geo_geo_search.search`): Forward geocode a city, town or village name anywhere in the world to coordinates, country, region (admin1), population and IANA timezone. Accepts 'Name', 'Name, Region' or 'Name, Country' and alternate/local-language names; most populous match first. City level (population >= 1,000), not street addresses. Price $0.001 USDC on Base per call, paid via x402 (MCP transport); the first 5 unpaid calls per day per client are a free trial.
