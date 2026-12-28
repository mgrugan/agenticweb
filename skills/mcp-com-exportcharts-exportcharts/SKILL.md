# Export Charts

World trade by country, partner and product, US state trade, and an HS code finder.

Hosted MCP server `https://exportcharts.com/mcp`, listed in the official MCP registry as `com.exportcharts/exportcharts`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Rank countries, products or U.S. states** (`shopping.exportcharts_trade_rankings.get`): Ready-made lists: largest exporters, importers, surpluses and deficits, exports per person or as a share of the economy, growth, dependence on one product, market or on China and the United States, the most traded products, and U.S. states by trade.
- **Find a customs code** (`shopping.exportcharts_find_hs_code.search`): Finds six-digit Harmonized System (HS 2022) codes for a product, or says what a code covers. These six digits are the same in every country; import duties and longer national codes are not included.
- **Statistics on world exports** (`shopping.exportcharts_export_statistics.get`): Checked numbers on world trade in goods, to cite in an article or an answer: total exports, the largest exporters and products, services, U.S. exports, trade growth and who depends on whom. Each number comes with who measured it, the period, the sample, the origin and a link to cite. For one country or product, use the other tools.
