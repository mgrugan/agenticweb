# NuaSense Agricultural Data

East African agriculture: fertilizer and crop prices, satellite demand, news, farm sensors.

Hosted MCP server `https://mcp.nuasense.com/`, listed in the official MCP registry as `com.nuasense/agri-data`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Market data menu** (`media.agri_data_market_meta.get`): The valid names: fertilizer varieties, price fields, sources and the counties with data, plus the menu of analyses and trust guidance on how to answer. Use it when a name is refused or to see what can be asked.
- **Demand board** (`media.agri_data_demand_board.get`): 'Where are crops growing above their seasonal normal right now?', 'where should I focus fertilizer sales?'. Ranks ALL counties by current fertilizer DEMAND pull. Top = cropland most ABOVE its own seasonal normal (blended with cropland_intensity + affordability). The relative view that discriminates (demand_signal says 'rising' for most in the rains). Set country=tz/ug/rw to rank that country's admin units instead of Kenya.
- **Fertilizer market size** (`media.agri_data_fertilizer_market_size.get`): Country-level fertilizer MARKET SIZING for Kenya, Tanzania or Uganda (FAOSTAT + JRC ASAP). Returns fertilizer_use (N/P/K consumption, imports, and use_per_area_of_cropland kg/ha — LOW kg/ha = under-fertilized = sales upside), top_crops_by_area (where demand sits), and crop_condition (current ASAP production anomaly). Use for 'how big / how underserved is the <country> fertilizer market'. FAOSTAT is annual (lags ~1-2y); fertilizer retail prices stay Kenya-only.
- **World fertilizer benchmark** (`media.agri_data_global_fertilizer_benchmark.get`): World Bank GLOBAL benchmark prices (USD/metric tonne) for DAP, urea, MOP, TSP, phosphate rock, each with 12-month change, plus a world_summary. Import-cost / world-direction signal — context for local moves.
