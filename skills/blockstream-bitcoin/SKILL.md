# Blockstream Bitcoin Explorer

Bitcoin blockchain data from Blockstream's explorer: fee estimates, the latest blocks and the pending transaction backlog.

- **Category:** finance
- **Website:** https://github.com/Blockstream/esplora/blob/master/API.md
- **API:** https://blockstream.info
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Estimated fee rate for confirmation within a number of blocks

`finance.blockstream_bitcoin_fees.list` · `GET /api/fee-estimates` · passed 3/3 live tests, ~55 ms

Example:

```json
{
  "action": "finance.blockstream_bitcoin_fees.list",
  "inputs": {}
}
```

### The ten most recent blocks

`finance.blockstream_bitcoin_blocks.list` · `GET /api/blocks` · passed 3/3 live tests, ~60 ms

Example:

```json
{
  "action": "finance.blockstream_bitcoin_blocks.list",
  "inputs": {}
}
```

### Size of the pending transaction backlog

`finance.blockstream_bitcoin_network.get` · `GET /api/mempool` · passed 3/3 live tests, ~60 ms

Example:

```json
{
  "action": "finance.blockstream_bitcoin_network.get",
  "inputs": {}
}
```

## Site map

Crawled 3 page(s) on https://github.com.
Forms found: 3 (0 search).
OpenSearch: https://github.com/opensearch.xml
Publishes llms.txt.

