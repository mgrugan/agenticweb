# Boat Day

Read-only boating data: Seacoast ME-NH boatyards, cited winter storage prices, boat models, value.

Hosted MCP server `https://bestboatday.com/api/mcp`, listed in the official MCP registry as `com.bestboatday/boatday`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **find_yards** (`data.boatday_find_yards.search`): First call right now: {"region":"seacoast","q":"kittery"}. Start here (step 1 of 3). Find Seacoast ME–NH and Casco Bay boatyards, marinas, moorings and storage near a town (public-web listings, not partners). Example: {"region":"seacoast","q":"kittery"}; then pass a returned id to get_yard and price the job with get_seacoast_costs. All arguments are optional; no arguments lists every yard. Each yard carries winterStoragePrice: a yard-confirmed 2026–27 price with confirmed_at and verification_event_id, or null when unconfirmed. Set confirmed=true for confirmed yards only. Human-readable index: 
- **get_seacoast_costs** (`data.boatday_get_seacoast_costs.get`): Step 3 of 3 (also fine as a first call). Seacoast ME–NH winter-job prices: posted storage, winterize, haul and spring commissioning rates from yards' own rate pages (each with source_url and the date read), plus yard-confirmed winter storage prices. Advisory, not quotes. Example: {"service":"storage","state":"ME","loa_ft":26}. Pass loa_ft to filter by boat length and get per-foot arithmetic; pass yard_id (from find_yards) for one yard; no arguments returns every posted price. Explained for people (how haul-out works, per-foot vs per-square-foot, what packages include): /guides/winter-storage-h
- **search_boat_models** (`data.boatday_search_boat_models.search`): Search the Boat Day boat model graph (US recreational models; demo/educational specs, flagged demoData). Filter by q, type, brand, length, propulsion, trailerable.
- **estimate_total_cost_of_ownership** (`data.boatday_estimate_total_cost_of_owner.get`): Annual + hold-period total cost of ownership (storage, insurance, maintenance, fuel, fees, depreciation) as bands. Side-effect free.
- **get_state_boating_rules** (`data.boatday_get_state_boating_rules.get`): US state boating rules: registration, titling, boater education, BUI, PFD notes, official agency links. Omit code for the index.
