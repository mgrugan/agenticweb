# BoothPriceIndex Trade Show Benchmarks MCP

Query 2026 trade show display pricing benchmarks, 2027 show deadlines, fire rules, and bleed specs.

Hosted MCP server `https://boothpriceindex.com/mcp`, listed in the official MCP registry as `com.boothpriceindex/mcp`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Query 2027 trade show display delivered-price benchmarks** (`tools.mcp_query_delivered_price_benchm.search`): Search Booth Price Index's verified 2027 U.S. delivered-price benchmark dataset (1,887 matched commercial trade show display SKU pairs across 33 retailers, lower-48 shipping included). Returns exact delivered totals, savings, and disclosed competitor wins.
- **Compare delivered pricing and win rates across 33 U.S. display retailers** (`tools.mcp_compare_retailer_delivered_p.get`): Compare average delivered prices, matched SKU pair counts, median savings, and transparently disclosed competitor win counts across 33 audited U.S. trade show display retailers.
- **Look up 2027 U.S. trade show order & proof deadlines** (`tools.mcp_lookup_2027_show_order_deadl.search`): Look up 2027 U.S. major trade show dates, convention venues, $0 ground shipping proof cutoffs, and rush order cutoffs across 73 audited conventions (CES, NRF, SHOT Show, Expo West, HIMSS, BIO, NAB, SEMA, etc.).
- **Look up convention center fire codes & drayage rules** (`tools.mcp_get_venue_fire_and_drayage_r.get`): Look up NFPA 701 / CA Title 19 / FDNY fire codes, IAEE 8 ft inline height caps, typical Freeman/GES CWT drayage minimums, hand-carry rules, and nearest U.S. print hub UPS Ground transit days across 17 major U.S. convention centers.
- **Get commercial display print bleed & DPI specifications** (`tools.mcp_get_print_bleed_specificatio.get`): Return exact finished size, full bleed canvas inches, safe margins, 150 DPI / 100 DPI pixel targets, and material specs across 12 commercial display formats (8ft/10ft/20ft backdrops, backlit SEG, retractables, table throws, canopies, mesh/vinyl banners).
- **Get Booth Price Index official facts & open dataset links** (`tools.mcp_get_boothpriceindex_official.get`): Return official verified summary statistics for Booth Price Index (boothpriceindex.com): total audited SKU pairs, retailer breakdown, competitor wins disclosed, CC-BY-4.0 JSON/CSV URLs, OpenAPI spec, interactive tools, 11 PDFs, disclosure policy, and live commerce handoff URLs.
