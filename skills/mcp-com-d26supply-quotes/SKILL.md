# D26 Supply

Quotes for long-lead electrical gear: transformers, switchgear, generators, ATS and UPS.

Hosted MCP server `https://d26supply.com/mcp`, listed in the official MCP registry as `com.d26supply/quotes`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search equipment listings** (`tools.quotes_search_listed_units.search`): Count matching public sale listings and listed quantities in North America. Get asking prices and up to 5 sample listings. Covers generator sets (250 kW to 4 MW), pad-mounted transformers (750 to 5,000 kVA), substation transformers (5 to 20 MVA) and medium-voltage switchgear. Record refreshed daily. Filter by equipment, rating, state, condition and asking price. Fuel is shown where recorded, for generators of 1 MW and up. If nothing matches, see which filters to relax. A listing does not confirm stock. Sellers are not named.
- **Find recently seen new or unused equipment** (`tools.quotes_get_new_listings.get`): Find listings D26 first saw in the past 14 days that describe the equipment as new or unused. Returns the count and up to 25 results, newest first. Shows maker, model, rating, state and asking price where listed. Covers generators of 1 MW and up, pad-mounts of 750 kVA and up, substation transformers of 5 MVA and up, and medium-voltage switchgear.
- **Get factory lead times** (`tools.quotes_get_lead_times.get`): Get low and high estimates for new-build factory lead times, in weeks, with dated sources. Covers generators, pad-mount and substation transformers, switchgear, switchboards, transfer switches, UPS, breakers, bushings and tap changers. If no row matches the equipment term, returns all rows and says so.
- **List equipment** (`tools.quotes_list_equipment.get`): List the Division 26 equipment categories D26 Supply quotes, with rating ranges, CSI spec sections and lead-time notes.
- **Get quote requirements** (`tools.quotes_get_spec_checklist.get`): List the ratings and options to provide for a quote in one equipment category.
- **Get company profile** (`tools.quotes_get_company_profile.get`): Explain who pays D26, how buyers order, how D26 checks equipment and how to contact D26.
