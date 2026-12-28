# Dose Drugs

Official Egyptian medicine prices, cheaper same-ingredient boxes and price history (EN/AR).

Hosted MCP server `https://drugs.doseshq.com/mcp`, listed in the official MCP registry as `com.doseshq.drugs/dose-drugs`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Egyptian medicines** (`shopping.dose_drugs_search_medicines.search`): Find medicines sold in Egypt by brand name, active ingredient or company, in English or Arabic, or by barcode. Returns the official price in EGP and a link to each medicine page. Use this first to get medicine ids. Never guess a price: if nothing matches, say so.
- **Conditions** (`shopping.dose_drugs_list_conditions.get`): Everyday conditions (cold & flu, acidity, diabetes…) that Dose Drugs groups medicines under, with how many products each has.
- **Price changes and alerts** (`shopping.dose_drugs_price_changes.get`): Official Egyptian price changes across ALL medicines, newest first: what went up or down, by how much and when. Filter by date (since), direction (up/down), a brand or ingredient, or a condition slug. Use for "what got more expensive this week", "did insulin prices change", price alerts. Shows each medicine's latest change only.
- **Widely stocked medicines** (`shopping.dose_drugs_popular_medicines.get`): Well-known medicines from the ingredients with the most brands in Egypt, and how many brands share each ingredient. Ranked by number of brands, not by sales or searches.
- **Active ingredients with the most brands** (`shopping.dose_drugs_top_ingredients.get`): Active ingredients sold under the most brand names in Egypt. Search one with search_medicines (field "ingredient") to see its brands.
- **About the Dose Drugs catalogue** (`shopping.dose_drugs_catalogue_info.get`): How many products, medicines and active ingredients the catalogue holds, when it last changed, and where prices come from. Call when the user asks how current or complete the data is.
