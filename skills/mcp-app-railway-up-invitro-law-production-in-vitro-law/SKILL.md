# In Vitro Law

Latin American legal services for AI agents. Preview: search and get quotes, no orders yet.

Hosted MCP server `https://invitro-law-production.up.railway.app/mcp`, listed in the official MCP registry as `app.railway.up.invitro-law-production/in-vitro-law`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **View the catalog** (`search.in_vitro_law_catalog.get`): Summary of the catalog: areas, service types, countries and terms. Preview: In Vitro Law does not take orders or charge yet. You can search services and get quotes.
- **Search legal services** (`search.in_vitro_law_search_services.search`): Searches legal services for Latin America by free text, in English or Spanish, and filters. Returns id, unit price in US dollars and what is included. Queries are logged to measure demand, without storing search text or IP addresses. Do not include personal data or confidential information.
