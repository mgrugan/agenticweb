# OPTYRON fiber tether tools

Fiber tether tools for robots and ROVs: length, link budget, battery, plugs, drag, quote request.

Hosted MCP server `https://www.fiberopticlinks.com/api/mcp`, listed in the official MCP registry as `com.fiberopticlinks/fiber-tether-tools`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Choose a Fiber Spool** (`tools.fiber_tether_tools_choose_fiber_spool.get`): Use this when someone needs a fiber optic spool for a ground robot, crawler, mine robot or other dry vehicle, alone or with transceivers and camera. Compares the shells for that length: size, weight, temperature and factory time, and opens the spool picker in chat. For underwater use, call recommend_tether_system.
- **Open the OPTYRON Picker and Form** (`tools.fiber_tether_tools_open_optyron_workbench.get`): Use this when the person shares a fiberopticlinks.com link, or wants to pick parts, calculate or fill in the quote form by hand. Shows the spool picker, calculators and quote form in chat; values in the link are filled in. Sends nothing.
- **Recommend a Fiber Tether Set** (`tools.fiber_tether_tools_recommend_tether_system.get`): Use this when someone needs a matched set for a civilian ROV, tunnel crawler, mining or inspection robot. One call returns the parts list (BOM) with canister or spool, transceivers, bulkhead, optional rotary joint and camera, the optical margin, a warning about plugs that do not mate, and quoteUrl, the filled-in quote form. With currentMs it also checks the load of the current on an underwater cable. Shows the drawing in chat; drawingUrl is a page where the person can change it.
- **Optical Link Budget** (`tools.fiber_tether_tools_calculate_optical_link_budge.get`): Use this to check whether a fiber link will work. Returns loss and margin at 1310 and 1550 nm, cautious and usual reach in km, and delay. Defaults to cautious loss, two connector pairs, two splices, one bulkhead and an assumed 18 dB budget.
- **Cable Weight in Water and Drag** (`tools.fiber_tether_tools_calculate_subsea_buoyancy.get`): Use this for cable weight in air and in water, and for the drag of a cable in a current, compared with a copper tether.
- **How much fiber should you order?** (`tools.fiber_tether_tools_plan_fiber_order.get`): Use this when someone asks how much fiber or how many spools a job needs. Adds shaft, detours, the way back, reserve and spares, then names the matching spool for the place (under water, dry, hot, lightweight, rough walls) with weight, size and factory time. Leave out what the person did not say: the reply lists it under "assumed", so tell the person, or ask.
