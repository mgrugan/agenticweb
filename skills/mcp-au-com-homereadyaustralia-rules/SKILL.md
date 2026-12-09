# HomeReady Australia rules

Australian stamp duty, first home buyer and grant rules by state, with sources; a duty calculator

Hosted MCP server `https://homereadyaustralia.com.au/mcp/`, listed in the official MCP registry as `au.com.homereadyaustralia/rules`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Calculate Australian stamp duty** (`tools.rules_calculate_stamp_duty.get`): Works out transfer (stamp) duty, any foreign buyer surcharge and the total on an established home bought whole, in any Australian state or territory, from HomeReady Australia's rules file: general rates, home and owner-occupier rates, first home buyer exemptions and concessions. Returns the figures, the rate or concession used, notes giving the conditions, exact=false where a lower amount may apply that isn't worked out, and the rules used. Not covered: new homes, off-the-plan, vacant land, a purchase where only some buyers are foreign persons, and Queensland claims on part of a property. Gene
- **List Australian property duty rules** (`tools.rules_list_rules.get`): Lists HomeReady's checked rules for Australian stamp (transfer) duty scales, first home buyer exemptions and concessions, foreign buyer surcharges, first home owner grants, the 5% Deposit Scheme's price caps, Victoria's gas connection rules and Default Market Offer electricity prices, by state or territory, plus national rules (FIRB application fees, the ban on foreign purchases of established dwellings) under AU. Returns each rule's id, title, status and the date its sources were last checked, with the rules file version and terms. General information only.
