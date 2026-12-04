# RentADriver

Book real same-day package deliveries with vetted drivers: quote, book, track, proof of delivery.

Hosted MCP server `https://mcp.rentadriver.ai/mcp`, listed in the official MCP registry as `ai.rentadriver/rentadriver`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List service areas** (`media.rentadriver_list_service_areas.get`): Cities with currency, timezone, radius and tier. tier is driver presence, not whether booking works: "live" = drivers based there were online in the last 24 h; "scheduled" = bookable, approved drivers are based there (book ahead, we match one); "waitlist" = not bookable yet. Never call a scheduled city unavailable or not live; say it is bookable ahead. Free.
- **Platform stats** (`media.rentadriver_get_platform_stats.get`): Live counts: service areas, deliveries, agents connected.
- **Search the docs** (`media.rentadriver_search_docs.search`): Search RentADriver's published documentation (API, MCP tools, pricing, coverage, integrations, answers, FAQ). Returns titles, absolute URLs to cite and a snippet; read a page with read_docs_page.
- **List docs sections** (`media.rentadriver_list_docs_sections.get`): Every documentation section with its pages (title and URL).
