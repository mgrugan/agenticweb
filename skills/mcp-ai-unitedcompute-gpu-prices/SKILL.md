# GPU Cloud Prices

Live rental prices and real availability for 70+ GPUs (H100, B200, RTX 5090) across 50+ clouds.

Hosted MCP server `https://unitedcompute.ai/mcp?src=registry`, listed in the official MCP registry as `ai.unitedcompute/gpu-prices`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search GPU offers** (`tools.gpu_prices_search_gpu_offers.search`): Find cloud GPUs (on demand) you can rent right now, cheapest first, across all tracked clouds: single GPUs by default, or whole machines with 2, 4, 8 or 16 GPUs via gpu_count. Returns price per GPU-hour in USD (and per machine for multi-GPU), cloud, stock level, regions and a link to rent.
- **List GPU models** (`tools.gpu_prices_list_gpus.get`): All tracked GPU models with VRAM, the cheapest price you can rent each at right now (data center and community) and how many clouds have it in stock.
- **List GPU clouds** (`tools.gpu_prices_list_providers.get`): Every GPU cloud in the index, with its website, whether it is a marketplace or reseller, and how many offers it has in stock.
