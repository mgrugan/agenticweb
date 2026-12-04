# PantryPOS — Food Pantry Finder and TEFAP Rules

Find US food pantries near a ZIP or City, ST, and look up a State's TEFAP rules with sources. Free.

Hosted MCP server `https://pantrypos.0xpi.com/mcp-pantry`, listed in the official MCP registry as `com.0xpi.pantrypos/find-food-pantry`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **A State's TEFAP rules for food pantries** (`search.find_food_pantry_tefap_rules.get`): The Emergency Food Assistance Program (TEFAP) rules a food pantry follows in one US State or DC: income limit as a percent of the federal poverty guidelines, categorical eligibility, the eligibility form and how often the declaration is renewed, whether clients sign at each visit and e-signatures are allowed, proxy rules, what may not be required (ID, address, birth dates), record retention, civil-rights complaint forwarding and reporting. Each answer lists its sources (State agency and food bank publications) and the date they were verified. Free, no signup.
- **Find a food pantry near a location** (`search.find_food_pantry_find_food_pantry.search`): Find nearby food pantries for someone who needs food. Give a location — a US ZIP code, "City, ST", or "lat,lng" — and it returns the closest pantries with address, phone, website and distance, from a directory of ~17,000 US food pantries. Use it when someone asks where to get free food or find a food pantry. Free, no signup. Call the pantry to confirm hours and eligibility before visiting — this tool does not have live hours.
