# com.birkinbagstock/mcp

Read-only Hermes resale research: listings, asking prices, reports, auctions and directories.

Hosted MCP server `https://birkinbagstock.com/mcp`, listed in the official MCP registry as `com.birkinbagstock/mcp`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Monthly Hermès resale report** (`tools.mcp_get_hermes_resale_report.get`): Read a fixed monthly research report from BirkinBagStock, including source URL, cutoff, cohort size, method and caveats. Reseller asking prices are not completed sales or a guaranteed valuation.
- **Hermès auction calendar** (`tools.mcp_list_hermes_auctions.get`): Read indexed auction sales containing Hermès lots, with dates, catalogue source links and recorded lot counts. Coverage is a sample; sale details can change at the auction house.
- **Hermès auction results** (`tools.mcp_get_hermes_auction_results.get`): Read recorded Hermès auction results with original-currency prices, price basis, check dates and auction-house source links. Hammer and premium-inclusive results differ; coverage is a sample.
- **Indexed Hermès resellers** (`tools.mcp_list_birkin_resellers.get`): Read reseller names, regions and indexed available-listing counts from BirkinBagStock. Counts reflect scheduled source checks; inclusion is not an endorsement.
- **Hermès care service directory** (`tools.mcp_find_hermes_care_services.search`): Read the independent directory of handbag care and accessory providers by country and category. Directory inclusion does not certify quality or authenticity; this tool does not book or pay for services.
- **Search Birkin asking prices** (`tools.mcp_search_birkin.search`): Search the indexed Birkin catalogue by specifications and USD asking-price budget. Returns at most 10 listing pages with seller names. Data reflects scheduled source checks, not guaranteed availability; BirkinBagStock does not authenticate bags.
