# HealthPass

Find verified travel-health doctors and request an appointment on HealthPass.

Hosted MCP server `https://travelhealthpass.app/mcp`, listed in the official MCP registry as `app.travelhealthpass/healthpass`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find a travel-health doctor** (`travel.healthpass_find_travel_health_provider.search`): Search verified travel-health doctors and clinics by country, city or position, service and language, nearest first when a position is given. Each result has a page and a HealthPass link where the traveller requests an appointment. Returns only providers a person has checked.
