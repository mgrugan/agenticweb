# Compare AI Cost

Sourced AI and GPU prices, charts by ID, and measured model-serving benchmarks.

Hosted MCP server `https://www.compareaicost.com/mcp`, listed in the official MCP registry as `com.compareaicost/ai-infrastructure`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find API models by name** (`tools.ai_infrastructure_search_models.search`): Search priced models by name, family or ID, for example Qwen or DeepSeek. Use the returned product_id with get_model_pricing or compare_serving_cost.
- **Get measured model-serving results** (`tools.ai_infrastructure_get_benchmark_results.get`): Retrieve published Qwen2.5-7B-Instruct field-test rows for an A40 or RTX 6000 Ada, including measured throughput and latency, derived GPU cost, setup and dataset links. Filter by GPU, engine or concurrency.
- **Compare published GPU examples** (`tools.ai_infrastructure_compare_gpu_offers.get`): Find dated single-GPU pricing examples by GPU name, VRAM per card, hourly budget or provider. An empty input lists the available examples. Use the returned offer_id in a self-hosted estimate.
- **Find Compare AI Cost guides and research** (`tools.ai_infrastructure_list_publications.get`): Search or list all published guides and research reports, including comparison reports. Optional collection selects guides or research. Use the returned path with read_publication. Continue with next_offset for further results.
- **List data hub charts** (`tools.ai_infrastructure_list_charts.get`): Find AI price charts by topic, with each chart's ID (C01, C02...), checked dates and links to the page, CSV download and embed. Pass a returned slug or chart ID to get_chart.
- **Query the published FOCUS price list** (`tools.ai_infrastructure_get_price_list.get`): Filter sourced prices by provider, service, pricing category, meter or price ceiling, then page through the results. The ceiling uses each row's published unit. Compare rows only when they share a PricingUnit and currency.
