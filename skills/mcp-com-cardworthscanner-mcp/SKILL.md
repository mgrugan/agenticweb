# CardWorthScanner — TCG Price, Centering & PSA Grading ROI Engine

Calculate PSA/BGS/CGC card grading ROI, 55/45 centering grades & Pokemon/Yu-Gi-Oh market values.

Hosted MCP server `https://cardworthscanner.com/api/mcp`, listed in the official MCP registry as `com.cardworthscanner/mcp`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Pokemon & Yu-Gi-Oh! Raw vs PSA 10 Market Price Lookup** (`shopping.mcp_lookup_tcg_card_market_price.search`): Look up raw TCGplayer USD, Cardmarket EUR, PSA 9, PSA 10, and BGS 9.5 graded prices for Pokemon, Yu-Gi-Oh!, and Sports cards by name or card number (e.g. "Charizard", "4/102", "Umbreon", "Blue-Eyes White Dragon").
- **PSA, Beckett (BGS), CGC & TAG Grading Scale Standards Lookup** (`shopping.mcp_lookup_psa_bgs_cgc_grading_s.search`): Look up exact front/back centering tolerances, corner sharpness, edge whitening, and surface rules for PSA 10 Gem Mint, BGS 10 Black Label, CGC 10 Pristine, and TAG 1000.
- **1999 Base Set 1st Edition, Shadowless & Unlimited Identifier** (`shopping.mcp_identify_vintage_pokemon_edi.get`): Identify 1999 Wizards of the Coast Pokemon Base Set print runs (1st Edition Thick/Thin Stamp, Shadowless Red Cheeks/Yellow Cheeks, Unlimited, 1999-2000 4th Print UK) from visual border and copyright cues.
- **Trading Card Size, Penny Sleeve & Grading Semi-Rigid Holder Spec Guide** (`shopping.mcp_check_card_sleeve_and_holder.get`): Look up exact card dimensions in mm/inches and required submission holder specs (Card Saver 1 semi-rigid vs 35pt/55pt/130pt toploader) for Standard (Pokemon/MTG/Sports) vs Japanese (Yu-Gi-Oh!) cards.
