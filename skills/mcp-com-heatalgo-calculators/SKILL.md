# HeatAlgo Calculators

Home heating calculators: heat loss, heat pump size, underfloor loops, radiators, U-value.

Hosted MCP server `https://mcp.heatalgo.com/mcp/registry`, listed in the official MCP registry as `com.heatalgo/calculators`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Quick heat loss estimate** (`tools.calculators_heat_loss_estimate_v1.get`): Estimate a whole house's heat loss in kW from its heated floor area, insulation, building type and design outdoor temperature. A quick estimate for a first conversation, not a design. Returns the estimate, a ±10% range and the link to the full free calculator.
- **Preliminary heat pump size** (`tools.calculators_heat_pump_size_v1.get`): Give a preliminary heat pump size in kW for a house from its heated floor area, insulation, building type and design outdoor temperature: the estimated heat loss, a power range and the nearest of the common nominal sizes (4, 5, 6, 7, 8, 9, 10, 12, 14, 16 kW). Preliminary only, not a selection of a model. Returns the link to the full free calculator.
- **Underfloor heating loop for one room** (`tools.calculators_ufh_loop_v1.get`): Lay one rectangular room's underfloor heating pipe at a given spacing and estimate the pipe length (in the room and the run to the manifold) and how many loops it needs to stay under the recommended loop length. Returns the link to the full free calculator with the drawing.
- **Radiator size for a room (beta)** (`tools.calculators_radiator_size_v1.get`): Size a steel panel radiator for one room: the room's estimated heat need in watts, then per panel type (11, 21, 22, 33) and height the shortest stock length that delivers it at the chosen flow/return temperature. Approximate, beta. Returns the link to the full free calculator.
