# Cheap GPUs

Live GPU rental and LLM inference prices across dozens of providers, plus GPU price forecasts.

Hosted MCP server `https://cheap-gpus.com/mcp`, listed in the official MCP registry as `com.cheap-gpus/cheap-gpus`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List GPU families** (`shopping.cheap_gpus_list_gpu_families.get`): List every GPU family tracked on cheap-gpus.com, with VRAM, live cheapest on-demand price (USD per GPU-hour), and how many providers currently offer it.
- **Cheapest GPU rentals** (`shopping.cheap_gpus_cheapest_gpu.get`): Cheapest current rental offers for one GPU family (e.g. "H100", "RTX 5090", "b200"), in USD per GPU-hour, cheapest first, one row per provider. pricing_type is "on_demand" (default; can't be interrupted) or "spot" (cheaper, the provider can reclaim the machine). limit: 1-10.
- **GPU price history** (`shopping.cheap_gpus_gpu_price_history.get`): Daily price history for one GPU family: each day's median across providers of each provider's cheapest offer (USD per GPU-hour). days: 1-90.
- **Find an LLM** (`shopping.cheap_gpus_find_model.search`): Search the LLM catalog by name (e.g. "deepseek v3", "gpt-oss", "llama 70b"). Returns model slugs to pass to cheapest_model_route / gpus_needed_for_model, most widely offered first. limit: 1-10.
- **Cheapest LLM providers** (`shopping.cheap_gpus_cheapest_model_route.get`): Cheapest inference providers for one LLM (e.g. "deepseek-v3", "gpt-oss-120b"; use find_model if unsure of the name). Prices are USD per 1M tokens; estimated_cost_usd is for the given input/output token counts. One row per provider, cheapest first. limit: 1-10.
- **GPU price forecast** (`shopping.cheap_gpus_gpu_price_forecast.get`): Market-implied future rental price for one GPU family (USD per GPU-hour), from prediction markets (Kalshi, Polymarket) and ICE futures, plus today's compute-index benchmarks and cheap-gpus.com's own current median price. Covers H100, H200, B200, A100, RTX 5090 and RTX PRO 6000; B300 has only the compute index so far.
