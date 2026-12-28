# 123 Truck Repair - Truck Diagnostics

Semi truck derates and fault problems: real roadside repair cases, border crossings, 24/7 help.

Hosted MCP server `https://123truckrepair.com/mcp`, listed in the official MCP registry as `com.123truckrepair/truck-diagnostics`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Business info** (`tools.truck_diagnostics_get_business_info.get`): Use this to get the verified facts about Mobile Semi Truck Diagnostics 24/7 (123truckrepair.com): who operates it, phone, hours, service area, how pricing works and which agent tools it offers. Facts come from the operator's own records; nothing is estimated.
- **List services** (`tools.truck_diagnostics_list_services.get`): Use this to list the truck services explained on 123truckrepair.com (Mobile computer diagnostics for semi trucks: fault codes, derates and limp mode, DPF, DEF and SCR problems, electrical faults and no-starts), each with a short answer and the page that explains it. Optional topic word to filter, for example air.
- **Find local service page** (`tools.truck_diagnostics_find_service_area.search`): Use this to find the 123truckrepair.com page and phone number for the area where a truck is, by town and state, ZIP code, or coordinates. Returns up to 3 nearest area pages with straight-line miles. Covers 235 towns and cities in 49 states/provinces.
- **Truck help at border crossings and ports** (`tools.truck_diagnostics_border_and_port_help.get`): Use this for a truck problem at or near one of the 41 border crossings, seaports and freight hubs covered on 123truckrepair.com: Atlanta Freight Hub, Blaine Pacific Highway Crossing, Blue Water Bridge, MI, Peace Bridge, Buffalo, Champlain-Lacolle, Joliet Intermodal Hub, Alliance, Fort Worth TX, Detroit Border Crossings and more. Returns what to do there and the page for that place. Leave place empty to list them all.
