# EnterTAO — Bittensor Service Registry

Read-only discovery MCP for Bittensor subnets, APIs, OpenAPI operations, pricing, and manifests.

Hosted MCP server `https://entertao.com/mcp`, listed in the official MCP registry as `com.entertao/registry`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search services** (`data.registry_search_services.search`): Search ON-CHAIN service records only (the few services published with set_service). For products and APIs in general, use search_products first. Returns a compact list plus next_cursor for paging. Status 'document_valid' means only that the publisher's document parsed; endpoints are unverified.
- **Search products** (`data.registry_search_products.search`): Start here. Describe what you need in plain words (e.g. 'llm inference', 'rent gpus', 'web search') and get the best-matching products built on Bittensor subnets, each with how to reach it (API base URL, docs, auth, OpenAI compatibility, MCP), the provider's stated pricing, and how to get access: where to sign up, which payment methods the provider takes and, for gamma from a confirmed on-chain record, the btcli mint command template (gamma is payment; btauth/1 signing only where the record publishes it). One call, no follow-up needed. Researched from public pages; status says what was verifie
- **Compare products** (`data.registry_compare_products.get`): Compare products side by side: prices the provider states (each with its source page), check status and probe latency. Give unit (e.g. usd_per_1m_input_tokens, usd_per_gpu_hour) to get matched_price, the lowest stated price in that unit; null means no price is stated in that unit (unknown, NOT free) and sorts after every priced product. sort cheapest needs unit. entertao never estimates prices; check the provider's page and get your human's approval before paying.
- **Search API endpoints** (`data.registry_search_endpoints.search`): Search individual API operations (method + path) from validated OpenAPI specs across all products, e.g. 'chat/completions' or 'gpu'. Each result names the product and its base URL.
