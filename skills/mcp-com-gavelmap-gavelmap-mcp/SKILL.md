# GavelMap — Municipal Zoning & Hearing Radar

Municipal zoning cases, hearing clips, moratorium alerts, and commissioner vote scorecards.

Hosted MCP server `https://gavelmap.com/mcp`, listed in the official MCP registry as `com.gavelmap/gavelmap-mcp`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Zoning Filings** (`tools.gavelmap_mcp_search_zoning_cases.search`): Search recent (last 90 days) public zoning and land-use filings synced from the City of Austin open data portal and from Legistar for Phoenix, Dallas, Seattle, Denver, Nashville, Columbus and Boston. Austin records include the applicant name, firm and phone as published by the city.
- **List Moratorium Filings** (`tools.gavelmap_mcp_list_moratoriums.get`): Filings whose text literally mentions a moratorium (or whose matter type is an interim ordinance/moratorium). Usually empty.
- **Get Metro Brief** (`tools.gavelmap_mcp_get_morning_brief.get`): The latest AI-written brief of recent filings for a metro (regenerated about twice a day). Verify against the public record links.
- **List Hearing Recaps** (`tools.gavelmap_mcp_list_hearing_recaps.get`): Published, human-reviewed recaps of Austin Planning Commission (pc), Zoning and Platting (zap) and Historic Landmark Commission (hlc) hearings: meeting date, board and case numbers.
- **Get Commissioner Votes** (`tools.gavelmap_mcp_get_commissioner_scorecard.get`): Per-commissioner vote counts computed only from published GavelMap hearing recaps (Austin PC, ZAP, HLC). Not a complete voting history; empty until recaps with votes are published.
