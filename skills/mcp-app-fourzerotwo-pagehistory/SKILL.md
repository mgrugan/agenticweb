# PageHistory

AI model API price history, model retirements, rate limits, GPU prices. Free tools; x402 per call

Hosted MCP server `https://fourzerotwo.app/mcp`, listed in the official MCP registry as `app.fourzerotwo/pagehistory`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find covered AI models (free)** (`shopping.pagehistory_find_ai_models.search`): Free: which AI models and providers the token price table covers (no prices), to check before paying for get_ai_prices or get_ai_price_history. Gives the target_id and model names those tools take, and says when a name now runs another model (get_model_switches). Nothing found? request_coverage asks for it.
- **Find covered GPUs (free)** (`shopping.pagehistory_find_gpu_cards.search`): Free: which GPUs and clouds the GPU rental price table covers (no prices), to check before paying for get_gpu_prices or get_gpu_price_history. Gives the target_id and GPU names those tools take. Nothing found? request_coverage asks for it.
- **List tracked pages (free)** (`shopping.pagehistory_list_pages.get`): Free: the company pages PageHistory checks daily or, for the main AI price pages, hourly (pricing, terms of service, careers, catalogs, AI model retirement schedules), with their ids, first capture, last check and number of recorded changes. Collections: global-listed, global-ai, cn-ai-pricing, cn-listed, jp-listed.
