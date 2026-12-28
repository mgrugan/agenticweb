# YourBlock

Granny flat rules for every Australian state, price ranges and Victorian rents, with sources.

Hosted MCP server `https://yourblock.com.au/mcp`, listed in the official MCP registry as `au.com.yourblock/granny-flats`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search YourBlock** (`shopping.granny_flats_search.search`): Find pages on yourblock.com.au about granny flats in Australia: the rules in a state, cost, sizes and floor plans, prefab and kits, builders, rent. Returns the best pages with a short extract and each page's id.
- **List the guides** (`shopping.granny_flats_list_guides.get`): Every guide on yourblock.com.au with its summary, link and the date its facts were last checked. The list can be narrowed by state or by topic: curious (Start here), rules (Rules and permits), price (Cost), rent (Rent), design (Sizes and plans), build (Building it and builders). The pages for each Melbourne suburb and each town in regional Victoria are not listed one by one: search finds them.
- **Granny flat rules in a state** (`shopping.granny_flats_get_granny_flat_rules.get`): The granny flat rules of one Australian state or territory: what the law there calls it, the size limit, whether a planning permit or application is needed, and the words quoted from the law with a link to the document. For Victoria it also gives the values the 3D check measures a block against. Detail "full" adds every quoted passage for the state.
- **Granny flat price range** (`shopping.granny_flats_get_price_range.get`): The price range for a granny flat by size, from prices Australian builders publish: the lowest and highest figures, how many builders they come from, and what the range leaves out. With no size it lists every standard size from 30 to 80 m². The result is always a range, never one figure; some sizes are not priced yet and say so.
- **What to check before hiring a builder** (`shopping.granny_flats_get_builder_checks.get`): What a state's own government pages say about hiring a builder for a granny flat: licence or registration, the register to check it on, contracts, insurance, the largest deposit and cooling-off, each quoted word for word with its link. Read for Victoria, NSW, Queensland and the ACT; other states say plainly that nothing has been read.
- **Where the 3D check works** (`shopping.granny_flats_get_coverage.get`): Where YourBlock's 3D check can load an address and where it cannot yet, state by state, with the reason, the rules page for each state and the credit for the map data it uses.
