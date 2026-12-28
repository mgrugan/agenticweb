# Pulsy Protocols

Real cross-chain transfers indexed by XFlow, plus verified protocol contracts, events and ABIs.

Hosted MCP server `https://protocols.pulsy.app/mcp`, listed in the official MCP registry as `app.pulsy/protocols`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List protocols** (`tools.protocols_list_protocols.get`): Lists the protocols with slug, name and category. Filter by category or text.
- **Search docs and code** (`tools.protocols_search.search`): Searches page sections and the passages of the uploaded documents (docs, code, ABIs) of one or all protocols, with chunk ids. Use it when a value or behaviour is not in the facts.
- **List bridges and chains** (`tools.protocols_list_bridges.get`): XFlow's bridge keys and chain keys with their names, as find_transfers takes them.
- **Find cross-chain transfers** (`tools.protocols_find_transfers.search`): Searches real cross-chain transfers that XFlow has indexed. Filters are optional and combine. Answers XFlow's JSON: items, and nextCursor when there are more pages. Each item has only the paths in fields, by default: id, exchange.name, protocol.name, withdrawnTimestamp, txIn.hash, txIn.blockchain.name, txIn.value, txIn.network.symbol, txIn.usdValue, txOut.hash, txOut.blockchain.name, txOut.value, txOut.network.symbol, txOut.usdValue
