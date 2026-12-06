# LegalLimit State DUI Laws

US state DUI law data (not legal advice): BAC limits, felony thresholds, first-offense penalties

Hosted MCP server `https://www.legallimit.com/mcp`, listed in the official MCP registry as `com.legallimit/dui-laws`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List states covered** (`data.dui_laws_list_jurisdictions.get`): Lists the 50 US states and the District of Columbia that LegalLimit.com covers: id, name, postal code, the state's name for the offense (DUI, DWI, OWI, OUI or OVI), state page, last review date, and whether the state's penalty figures are provisional.
- **Compare states on one topic** (`data.dui_laws_compare_states.get`): Compares states on one topic, each value with its statute citation: "bac_limits" (adult, commercial, under-21 and enhanced BAC limits and test refusal), "felony_threshold" (ordinary repeat-offense felony point with its time limit and selected exceptions) or "first_offense_penalties" (ordinary adult first-offense jail, fine, license and interlock rules with their conditions). Leave "states" empty for all 50 states and DC. For first_offense_penalties, name the states you need: all 51 together is about 230 KB of JSON.
