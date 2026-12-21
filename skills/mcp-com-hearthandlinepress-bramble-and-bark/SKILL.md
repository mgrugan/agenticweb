# Bramble & Bark Co. Pet Safety & openFDA APIs

30 SKUs: 9 live $0.01-$0.04 x402 openFDA pet recall, toxicology & AAFCO nutrition APIs + pet gear.

Hosted MCP server `https://bramble-and-bark-co.vercel.app/api/mcp`, listed in the official MCP registry as `com.hearthandlinepress/bramble-and-bark`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search 30-SKU Bramble & Bark Catalog** (`tools.bramble_and_bark_search_pet_catalog.search`): Search Bramble & Bark Co.'s 30-SKU live pet catalog (16 curated US/CA physical & hybrid pet essentials $22-$139, 5 printable pet-parent care guides $2.99-$14.99, and 9 pay-per-call veterinary & openFDA x402 micro-APIs $0.01-$0.04) with live USD & exact Base/Arbitrum/Ethereum USDC pricing.
- **Check Pet Food, Plant & OTC Med Safety** (`tools.bramble_and_bark_check_pet_food_safety.get`): Check veterinary safety for 200+ real foods, houseplants, garden plants, and human OTC medications for dogs and cats (returns verdict SAFE/CAUTION/TOXIC/EMERGENCY, active toxin, clinical signs, immediate action, and safe alternatives).
- **Check Live openFDA Pet Food Recalls** (`tools.bramble_and_bark_check_openfda_pet_recalls.get`): Query live FDA openFDA Food Enforcement pet food and treat recall records by brand or keyword, returning total recall_count, Class I/II/III counts, recalling firms, reasons, dates, and A-F safety risk grade.
