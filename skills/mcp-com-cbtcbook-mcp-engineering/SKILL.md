# CBTC Engineering Tools

Search and compare CBTC projects and prices. Calculate train headway and passenger capacity.

Hosted MCP server `https://mcp.cbtcbook.com/mcp`, listed in the official MCP registry as `com.cbtcbook.mcp/engineering`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search CBTC projects** (`travel.engineering_search_cbtc_projects.search`): Find metro projects by line, city, supplier or evidence status. Returns stable IDs, city coordinates, public sources and dated milestones. 查询全球 CBTC 项目。
- **Find public contract prices** (`travel.engineering_search_contract_costs.search`): Find nominal CBTC prices, winning bids and supplier shares by project or location. Returns original currency, boundary and sources. 查询公开合同与中标价。
- **Calculate planning headway** (`travel.engineering_calculate_headway.get`): Estimate interval and trains per hour from one-direction line, station and terminal constraints plus margin. For planning examples only. 计算计划行车间隔。
- **Calculate passenger capacity** (`travel.engineering_calculate_capacity.get`): Estimate directional hourly throughput from headway, train size and loading. Enter 85 for 85 percent. Uniform service planning example. 计算单向小时运能。
