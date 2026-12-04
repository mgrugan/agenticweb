# IsraBase

Search Israeli companies, nonprofits and partnerships from data.gov.il. Read-only, no key.

Hosted MCP server `https://israbase.com/mcp`, listed in the official MCP registry as `com.israbase/israbase`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search the registry** (`search.israbase_search_companies.search`): Search Israeli companies, nonprofits or partnerships by name or number. חיפוש חברות, עמותות או שותפויות לפי שם או מספר. Optional city, status and segment apply to companies. segment matches the HTTP API type query: government, public, foreign or bonds. Default active_only returns visible (publicly listed) rows only. Set active_only to false to include unlisted rows. Direct get_* tools always look up by number, listed or not.
- **List companies in a city** (`search.israbase_list_companies_by_city.get`): Visible companies in one city. חברות גלויות בעיר אחת. Same rows as GET /api/v1/companies/by-city.
- **List companies by type** (`search.israbase_list_companies_by_type.get`): Visible companies in one segment: government, public, foreign or bonds. חברות גלויות לפי סוג. Same rows as GET /api/v1/companies/by-type.
- **List businesses for sale** (`search.israbase_list_marketplace_listings.get`): Active IsraBase marketplace listings (עסקים למכירה). Blind-safe: a confidential listing has no company number. מודעות פעילות בלבד. במודעה דיסקרטית אין מספר חברה.
