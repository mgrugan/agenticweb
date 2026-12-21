# 알뜰패키지 (altpackage) — Korea package tour prices

Compare Korean overseas package tour prices by destination, month and travel agency (알뜰패키지).

Hosted MCP server `https://altpackage.com/mcp`, listed in the official MCP registry as `com.altpackage/packages`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **그 달 저렴한 여행지** (`travel.packages_cheapest_destinations.get`): Use this when the user asks where to go cheaply by package tour in a given month (e.g. "1월에 싸게 갈 해외여행지", "2월 동남아 패키지 어디가 저렴해"). Returns destinations ranked by the lowest package price for that month, with median price and number of packages. Optional region filter: 일본, 동남아, 중국, 유럽, 미주, 대양주.
- **다루는 목적지 목록** (`travel.packages_list_destinations.get`): Lists the package tour destinations 알뜰패키지 covers, grouped by region, with city codes. Use it when a destination name is ambiguous or not found.
