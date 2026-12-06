# Experience Bamfield

Plan and price trips to Bamfield, BC, and build the guest's cart link. Read-only; no key to connect.

Hosted MCP server `https://experiencebamfield.com/mcp`, listed in the official MCP registry as `com.experiencebamfield/experience-bamfield`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **What can be booked** (`shopping.experience_bamfield_list_products.get`): Every product on sale — cottages, kayaks and canoes, parking, moorage, fishing charters — with its id, business, what it holds, how many there are, and its published price. Start here: every other tool takes a product id from this list. A cottage's price depends on the dates (price_cottages).
- **Camping permits** (`shopping.experience_bamfield_camping_permits.get`): Where a camping permit is needed (the Deer Group and the Broken Group Islands), who issues it, what it costs, the longest stay, how long it takes, the campsites that can be applied for, and where the guest applies. The permit is not a line in the cart.
