# EscortFox

Read-only search of the EscortFox escort directory: cities, services and listing summaries.

Hosted MCP server `https://escortfox.com/mcp`, listed in the official MCP registry as `com.escortfox/escortfox`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List countries** (`search.escortfox_list_countries.get`): List the countries that have active EscortFox listings. Returns each country's code (e.g. "DE"), its English name and how many escort and venue listings it has, so you can tell whether the directory covers a place before searching. Use a code as `country` in list_cities and search_listings.
- **List services** (`search.escortfox_list_services.get`): List the services escorts can offer on EscortFox. Returns each service's slug and English name (e.g. "massage" = Massage). Use a slug as `service` in search_listings to find escorts who offer it; services apply to escort searches only.
