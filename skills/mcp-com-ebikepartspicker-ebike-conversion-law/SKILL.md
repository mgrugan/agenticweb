# EbikePartsPicker

US e-bike conversion legality by state, kit fit checks and range estimates. Read-only, no key.

Hosted MCP server `https://ebikepartspicker.com/mcp`, listed in the official MCP registry as `com.ebikepartspicker/ebike-conversion-law`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Check conversion kit fit** (`tools.ebike_conversion_law_check_build_compatibility.get`): Checks whether a conversion motor or kit fits a bicycle and matches a battery: bottom bracket or dropout width, wheel size, frame and fork material, battery voltage against the controller, and battery current rating against controller draw. Pass a component_id from list_components.
- **List all state e-bike laws** (`tools.ebike_conversion_law_list_state_ebike_laws.get`): Returns a one-line summary for all 50 states and DC: framework, wattage limit, speed limits, and whether licence, registration, insurance or a label is required. Use to compare states.
- **Get US federal e-bike law** (`tools.ebike_conversion_law_get_federal_ebike_law.get`): Returns the federal position: the consumer-product definition of a low-speed electric bicycle (15 U.S.C. 2085), the three-class definition for federally funded paths (23 U.S.C. 217), and the status of CPSC battery rulemaking.
- **List conversion motors and kits** (`tools.ebike_conversion_law_list_components.get`): Lists common e-bike conversion motors and kits with rated power, voltages, certification status and typical price. Optional filter by type.
- **Battery certification guidance** (`tools.ebike_conversion_law_get_battery_safety_guidance.get`): Explains UL 2271 and UL 2849, the difference between certified and 'tested to', and which states and cities require certified e-bike batteries, with sources.
- **Rebates that cover conversion kits** (`tools.ebike_conversion_law_list_conversion_kit_rebates.get`): Lists e-bike incentive programs and whether each covers conversion kits. Optional two-letter state filter.
