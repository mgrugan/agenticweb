# Pool Calculator

Pool chemical doses, gallons, shock, pump run time, heating and leak checks. From PoolDial.

Hosted MCP server `https://poolcalculator.donebyasking.com/mcp`, listed in the official MCP registry as `com.donebyasking/poolcalculator`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Check a water test and plan the fix** (`tools.poolcalculator_plan_water_treatment.get`): Check a full pool or spa water test against common target ranges and get the fixes in order with amounts. Also gives the LSI saturation index when pH, alkalinity, calcium and temperature are known. Use for "pH 8, chlorine 1, alkalinity 60 in 15,000 gallons, what do I add?" or "is my pool water balanced?".
- **Work out a shock dose** (`tools.poolcalculator_calculate_shock_dose.get`): Work out how much chlorine it takes to reach breakpoint and clear combined chlorine, which is ten times the combined chlorine reading. Use for "how much shock for 1 ppm combined chlorine?" or "my pool smells like chlorine, how much do I add?".
