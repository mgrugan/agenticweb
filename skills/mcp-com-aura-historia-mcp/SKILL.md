# Aura Historia

Search art and antiques from dealers and auction houses; manage your watchlist and saved searches.

Hosted MCP server `https://mcp.aura-historia.com/v1`, listed in the official MCP registry as `com.aura-historia/mcp`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get listing source coverage** (`search.mcp_getpubliclistingsourcecovera.get`): Count the providers Aura Historia monitors (those searchPublicListingSources returns with ingested true) by type and by where they are located: in total, per country (ISO 3166-1 alpha-2) and, within each country, per subdivision (ISO 3166-2), each with the providers whose location is not known at that level. Every type is present, zeros included. A country with an estimate also carries estimatedEligible, Aura Historia's estimate of how many eligible providers of each type it has, with a type omitted while it is not estimated, and estimatedAt; both are omitted for a country without one. A count
- **Get catalogue overview** (`search.mcp_getpublicoverview.get`): Get the latest calculated statistics of the Aura Historia catalogue: live listings, listings added in the last seven days, countries, languages and indexed providers by type, with the time they were calculated. Takes no arguments.
