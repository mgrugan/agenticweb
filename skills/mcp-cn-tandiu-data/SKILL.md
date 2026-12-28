# TANDIU AI infrastructure data

Free, no auth. Daily CN AI infra: LLM prices/history, GPU, agents, funding, MCP tracking, messaging.

Hosted MCP server `https://www.tandiu.cn/mcp`, listed in the official MCP registry as `cn.tandiu/data`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Agent search & web crawl API pricing** (`data.data_get_agent_search_api_pricing.search`): Normalized pricing comparison across 11 AI search and web fetch/crawl APIs (DeepSeek, Jina AI, Perplexity, Parallel, Tavily, Brave, Exa, Firecrawl, OpenAI/Anthropic built-in) for a given workload (search_k, fetch_k, tier, currency).
- **Overview of TANDIU datasets** (`data.data_about_tandiu_data.get`): What data TANDIU publishes, refresh cadence, price basis and how to cite. Call first.
- **LLM API prices and benchmarks** (`data.data_list_llm_prices.get`): Official API list prices (USD per 1M tokens) with Artificial Analysis, LiveBench 2.0 and Epoch AI scores for major US and Chinese LLMs. Includes vendor-assigned release tier (ultra: series flagship, pro: primary productivity workhorse, flash: fast high-throughput; independent of score and price) and is_matrix_primary flag. Filter and sort.
- **LLM price index** (`data.data_get_price_index.get`): Chain-linked LLM price index (CN, US or all models), 30-day change, median price and series.
