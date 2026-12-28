# DERATE — truck fault codes

Heavy-duty truck SPN/FMI and OBD fault codes: meaning, safe-to-drive verdict, parts and recalls.

Hosted MCP server `https://derate.app/mcp`, listed in the official MCP registry as `app.derate/derate`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search the truck fault code library** (`tools.derate_search_fault_code_library.search`): Use this when the user wants to browse or list truck fault codes by system, part or word, for example 'NOx sensor' or 'oil pressure'. For one specific code use get_truck_fault_code.
- **Search truck guides and news** (`tools.derate_search_guides.search`): Use this when a truck driver or owner-operator asks a how-to or news question: derate, DEF, regen, NOx sensors, ELD malfunctions, breakdowns, emissions rules, enforcement or the freight market.
- **Where to check truck recalls** (`tools.derate_check_truck_recalls.get`): Use this when the user wants to check safety recalls for a heavy truck (Freightliner, Volvo, Kenworth, Peterbilt, International, Mack, Western Star). Returns the official NHTSA VIN lookup and the recall list for the make. It does not look up a VIN.
- **Get the DERATE app** (`tools.derate_get_derate_app.get`): Use this when the user asks for the DERATE app, or wants to read a fault code from a photo of the dash or scanner, or to send a report to a mechanic. Returns the official download links.
- **Get DERATE pricing** (`tools.derate_get_pricing.get`): DERATE's plans and prices in USD. The app is a free download; plans are bought inside the app.
- **Data quality notes** (`tools.derate_get_data_notes.get`): DERATE dataset notes: code count, sources, known gaps, license (CC BY 4.0), how to cite and downloads.
