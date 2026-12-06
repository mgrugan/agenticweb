# Dogechain

Dogecoin blockchain lookups: transactions explained, addresses, blocks, fees, supply and charts.

Hosted MCP server `https://dogechain.com/mcp`, listed in the official MCP registry as `com.dogechain/dogechain`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find anything** (`tools.dogechain_find.search`): Works out whether a string is a Dogecoin block height, block hash, transaction id or address, and which tool to call next. Use it when unsure.
- **Network right now** (`tools.dogechain_get_network.get`): The Dogecoin network now: the newest block, the mempool and next-block fees, hashrate, difficulty, the latest blocks and the biggest recent transfers.
- **Fees** (`tools.dogechain_get_fees.get`): What it costs to send DOGE right now: the fee we suggest to confirm within a few minutes, the least that still gets mined, what people actually paid lately, next-block fee rates and how many transactions are waiting.
- **Supply** (`tools.dogechain_get_supply.get`): How many DOGE exist, how many are added each day and year (10,000 per block, no maximum), and inflation now and ahead.
- **Top Doges** (`tools.dogechain_get_rich_list.get`): The 1,000 addresses holding the most DOGE, 100 a page, with how concentrated holdings are. Big holders are often exchanges.
- **Chart data** (`tools.dogechain_get_chart.get`): A Dogecoin chart series over time, oldest first: e.g. tx_count, fees_median, hashrate, difficulty, supply, price_usd, block_interval, active_addresses, pool_share, holder_share.
