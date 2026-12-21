# Unitary

Find GPUs to rent by the minute, live prices, rental quotes and AI models on Unitary.

Hosted MCP server `https://unitary.cloud/mcp`, listed in the official MCP registry as `cloud.unitary/mcp`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List GPUs for rent** (`search.mcp_list_gpus.get`): Lists the GPUs that can be rented on Unitary right now, cheapest first, with the price per hour in CC and in US dollars. Each result has a listingId, which quote_rental needs. Prices are per minute of use; unused prepaid minutes are refunded.
- **List AI models** (`search.mcp_list_ai_models.get`): Lists the AI models that can be called through Unitary with credits, with the price per million input and output tokens in CC and US dollars.
- **Unitary platform stats** (`search.mcp_platform_stats.get`): Public usage numbers for Unitary: total jobs, minutes of compute billed, jobs running now and community GPUs online.
- **Network and contract addresses** (`search.mcp_network_info.get`): The blockchain Unitary runs on (chain id, RPC URL, block explorer), the Unitary contract addresses, the fixed credit price, and which LLM key providers it accepts.
