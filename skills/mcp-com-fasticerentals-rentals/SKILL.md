# Fast Ice Rentals

Commercial ice machine & refrigeration rentals: live catalog, sizing, and instant monthly quotes.

Hosted MCP server `https://api.fasticerentals.com/mcp`, listed in the official MCP registry as `com.fasticerentals/rentals`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Commercial Equipment Rental Catalog** (`shopping.rentals_search_equipment.search`): Browse and filter Fast Ice Rentals' live commercial equipment catalog (ice machines, back-of-house reach-in refrigerators/freezers, customer-facing glass-door display merchandisers, back-bar coolers, sandwich/pizza prep tables, undercounter and worktop refrigerators/freezers, milk coolers) with real all-inclusive monthly rental rates, specs, storage bin upgrades, and direct quote URLs. Delivery, setup and end-of-lease removal are free; the early_setup_charge and early_removal_charge amounts apply only if the customer leaves before the term ends.
- **List the Options Behind a Quote** (`shopping.rentals_get_quote_options.get`): List every question that shapes a quote, per equipment type: the field to send in get_instant_quote, a short question for the customer, the choices, the default, when the question applies, and whether each choice is priced instantly or by email right now. Use it before get_instant_quote to know what to ask.
- **Get Fast Ice Rentals Terms, Inclusions & Coverage** (`shopping.rentals_get_leasing_terms.get`): Return authoritative facts on Fast Ice Rentals' nationwide coverage (48 contiguous U.S. states & D.C.), what monthly rent includes and what is equipment-only, when rent starts, free removal at the end, early termination charges, damage charges, live starting monthly rates by category, hookup requirements, and the online e-sign & autopay process.
