# InstaVeil Agent Commerce

Instagram research, Story monitoring and creator comparison. MCP x402 paid calls, USDC on Solana.

Hosted MCP server `https://instaveil.com/mcp`, listed in the official MCP registry as `com.instaveil/agent-commerce`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **list_paid_products** (`tools.agent_commerce_list_paid_products.get`): List all InstaVeil x402 products with current prices, resource URLs, input schemas and examples.
- **get_product** (`tools.agent_commerce_get_product.get`): Get one InstaVeil x402 product in decision-ready form before an agent spends USDC.
- **get_purchase_instructions** (`tools.agent_commerce_get_purchase_instructions.get`): Return exact machine purchase steps for one InstaVeil product using x402 V2 and Solana USDC.
- **build_purchase_request** (`tools.agent_commerce_build_purchase_request.get`): Build a ready-to-send InstaVeil x402 POST request for one paid product so an autonomous agent can purchase with minimal integration work.
- **get_discovery_urls** (`tools.agent_commerce_get_discovery_urls.get`): Return canonical machine-readable URLs for InstaVeil x402, OpenAPI, llms.txt and human fallback.
