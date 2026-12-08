# Open Shop

Car key fobs, garage remotes and parts matched by FCC ID or part number. You pay on Stripe.

Hosted MCP server `https://buyopenshop.com/mcp`, listed in the official MCP registry as `com.buyopenshop/open-shop`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find a key fob** (`shopping.open_shop_find_key_fob.search`): Finds a replacement car key fob by the car's make, model, year and ignition type, or by the FCC ID printed on the current fob. Returns the matching part with its FCC ID, part numbers, chip, frequency and battery, the look-alikes that don't fit, whether it can be self-programmed, who has to program it and rough programming cost estimates (programming isn't included in the price), the price and a page link. Returns no_record when there is no record for that car or ID.
- **Find a part or accessory** (`shopping.open_shop_find_product.search`): Finds parts and accessories we sell: batteries, bulbs, chargers, cables, filters, phone and tablet accessories, power-tool batteries and blades, appliance, HVAC, plumbing and pool parts, car parts and more (the categories are at /products). Looks up by a number printed on the customer's current part, box or device (id: MPN, model number, UPC, OEM or interchange number, FCC ID or IC ID), or searches by what they need (query, for example "H11 LED headlight bulb" or "DeWalt 20V battery"). When the customer names a part number (RPWFE, LT1000P, 893MAX, CWTWB1U793), keep it in the query, or pass it 
