# PackIndex

Packaging material prices, quote checks, contract price adjustments, pack costing and supplier RFQs.

Hosted MCP server `https://opnplatform.com/api/mcp`, listed in the official MCP registry as `com.opnplatform/packindex`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search PackIndex codes** (`shopping.packindex_search_indices.search`): Find PackIndex codes by material, input, format or plain words ('polypropylene', 'recovered paper', 'natural gas', 'kraftliner', 'corrugated box'). Returns published codes with layer (L0 inputs, L1 raw materials, L2 semi-finished, L3 finished packs), region and unit — no prices. Use first when you don't know the exact code.
- **List index values (paginated)** (`shopping.packindex_get_all_indices.get`): Page through index values by layer: L0 primary inputs, L1 raw materials, L2 semi-finished (paid plans) and L3 finished packs. Prefer get_prices for specific codes; use this for portfolio scans. Paginate with limit/offset (next_offset is returned while more rows remain).
- **Compare a material across regions** (`shopping.packindex_compare_regions.get`): One material across regions — e.g. PP in Europe, US, China and the Middle East — in USD with spreads vs a reference region; add freight per unit and duty % to compare landed costs. Professional plan and above.
- **Market movers** (`shopping.packindex_get_market_movers.get`): Biggest risers and fallers among inputs (L0), raw materials (L1) and semi-finished (L2) over 1w / 1m / 3m / 1y, optionally within a group (e.g. 'polymer', 'fibre', 'energy'). Essential plan and above.
- **Estimate a corrugated box price** (`shopping.packindex_estimate_packaging_price.get`): Price a corrugated RSC box (FEFCO 0201) from internal dimensions and flute (E, B, C, F or double-wall), anchored to the PackIndex RSC benchmark, with a low/mid/high band, optional order total and a next-quarter projection. Returns the sources to cite.
