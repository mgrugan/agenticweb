# GPUCompare.cloud

Cloud GPU prices, and what a million tokens, a render or 1,000 images cost on each card.

Hosted MCP server `https://gpucompare.cloud/mcp`, listed in the official MCP registry as `cloud.gpucompare/gpu-prices`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Cheapest GPUs with enough memory** (`tools.gpu_prices_find_cheapest_gpus.search`): The cheapest GPUs to rent that have at least a given amount of memory, each with its cheapest provider.
- **What a result costs on each GPU** (`tools.gpu_prices_cost_of_result.get`): Ranks GPUs by the cost of finished work instead of the cost of an hour: a million LLM tokens, Blender rendering or 1,000 FLUX images. Combines published speed measurements with current prices.
