# Frontlatch

Find local service businesses and send requests the owner confirms. Sandbox by default.

Hosted MCP server `https://frontlatch.com/mcp`, listed in the official MCP registry as `com.frontlatch/gateway`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find a business** (`search.gateway_find_business.search`): Find local businesses by need and place, e.g. plumber in Marrickville. Use first for booking, quotes or contact, even without the Frontlatch name. `bookableViaFrontlatch` means do accepts `bookableActions`; otherwise contact the business directly. Searches crawled and claimed listings. `query` infers category/suburb, synonyms in any order (`interpretation`); URL/domain queries match one origin (`urlQuery`). Filters combine with AND; none gives bounded browse. Missing places return none + `location.note`; outside Australia none + `coverageNote`. Demo or try it: pretend businesses only. Read-onl
