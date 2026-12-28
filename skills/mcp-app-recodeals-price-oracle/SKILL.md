# RecoDeals EUR Price, Tax & APR Oracle (17 Markets)

EUR price valuations, 2027 car import taxes, rental yields & Omnibus discounts across 17 markets.

Hosted MCP server `https://recodeals.app/mcp/public`, listed in the official MCP registry as `app.recodeals/price-oracle`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Check a Fair Price** (`shopping.price_oracle_check_fair_price.get`): Looks up current market prices or checks a seller's asking price for a phone, laptop, appliance, car, motorcycle or tyre set in one of 17 markets (MD, RO, BG, IE, AE, DE, AT, NL, PL, LT, IT, EE, LV, PT, AM, SK, CZ); homes are not covered. Returns a price range in EUR (25th, 50th and 75th percentile of comparable listings) and, separately, prices of used listings, of new sealed items on classifieds sites and of new items in stores. With asking_price it also returns a verdict for each of them (verdict_by_channel). Accepts a model name, barcode (EAN, UPC or GTIN) or manufacturer part number; an a
- **Check Vehicle and Tyre Rules** (`shopping.price_oracle_inspect_vehicle_and_tire_com.get`): Returns general rules a buyer of a car, motorcycle, quad or tyres should know in one of 17 countries (MD, RO, BG, IE, AE, DE, AT, NL, PL, LT, IT, EE, LV, PT, AM, SK, CZ): when winter tyres are required, which marking they need (the snowflake symbol 3PMSF or M+S), the minimum tread depth and the age limit for tyres where one exists. Marks models imported from China without EU approval that charge through a Chinese GB/T port (outside the EU), and quads in the UAE not approved for public roads. Ends with a short checklist before paying. It does not look up a particular vehicle by plate or VIN. Ge
