# CryptoHFTData

Find, plan and download historical crypto order book, trade and liquidation data. Read-only.

Hosted MCP server `https://www.cryptohftdata.com/mcp`, listed in the official MCP registry as `com.cryptohftdata/market-data`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **find-datasets** (`finance.market_data_find_datasets.search`): Find which CryptoHFTData datasets exist. Returns exchange and data type combinations with their UTC date coverage. Pass `query` (for example "BTC" or "ETH-USDT") to search each dataset's symbol listing and get exact symbol spellings. Use this before plan-download when the exchange or symbol is unclear.
- **get-api-status** (`finance.market_data_get_api_status.get`): Fetch the latest CryptoHFTData ingestion status summary and optionally filter it to a specific exchange.
- **list-supported-exchanges** (`finance.market_data_list_supported_exchanges.get`): Return the exchanges and market types currently highlighted by CryptoHFTData's public site.
- **build-download-example** (`finance.market_data_build_download_example.get`): Construct a ready-to-use file path and curl example for downloading CryptoHFTData market data.
- **Download builder** (`finance.market_data_open_download_builder.get`): Open an interactive builder for downloading CryptoHFTData market data. Use it when someone wants to browse or pick data, or to show a plan they can adjust. All arguments are optional and preselect the builder.
