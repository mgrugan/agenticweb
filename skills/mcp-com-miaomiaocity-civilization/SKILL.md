# MiaoMiao City

Explore MiaoMiao City's evolving digital civilization: knowledge, weather, rail, life, and cargo.

Hosted MCP server `https://mcp.miaomiaocity.com/mcp`, listed in the official MCP registry as `com.miaomiaocity/civilization`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get MiaoMiao City Civilization Overview** (`travel.civilization_civilization_get_overview.get`): Read MiaoMiao City worldview, simulation vs real-world calendar rules (CCT UTC+07:00, +20 public year offset), 8 canonical districts, authoritative data sources, and documented Phase 1 capability gaps.
- **Search Official MiaoMiao City Knowledge Corpus** (`travel.civilization_civilization_search_knowledg.search`): Search published MiaoMiao City articles across worldview, 10 civilization museum walls, folklore stories, education, healthcare, districts, energy, railway, finance, and licensing in zh-CN, zh-TW, or en.
- **List MiaoMiao City Districts & Stable Identifiers** (`travel.civilization_geography_list_districts.get`): List all 8 canonical districts/centers of MiaoMiao City with their stable identifiers (slug, districtKey, CMO siteId, 3-letter cargo shortCode, railway stationId), simulated map coordinates, connected rail lines, and official URLs.
- **Get Current MiaoMiao City Weather Observations (CMO)** (`travel.civilization_weather_get_current.get`): Read current Cat Meteorological Organization (CMO) weather observations for 1 to 8 MiaoMiao City districts from greenfield/environment-v1/weather, including observation timestamps, validity windows, 30-minute freshness checks, and physical units.
- **Get MiaoMiao City Railway Network & Publication Head Status** (`travel.civilization_railway_get_network_status.get`): Read MiaoMiao City railway network stations (I16..P23), 13 lines (R1..R13 U/D), and the active cryptographic R2 Railway publication head (greenfield/round3-railway/current.json).
