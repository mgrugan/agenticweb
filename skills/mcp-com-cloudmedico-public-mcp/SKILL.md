# CloudMedico Public MCP

Read-only CloudMedico product information with verified source links.

Hosted MCP server `https://cloudmedico.com/public-mcp`, listed in the official MCP registry as `com.cloudmedico/public-mcp`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Product overview** (`shopping.public_mcp_get_product_overview.get`): Returns a concise CloudMedico public-product overview and canonical public source URLs. It never returns account, tenant, clinical, patient, registration, billing, or chatbot data.
- **Search public CloudMedico knowledge** (`shopping.public_mcp_search_public_knowledge.search`): Searches a bounded allow-list of verified public CloudMedico pages and returns canonical source URLs. It never searches tenant, account, clinical, patient, registration, billing, or chatbot data.
- **Feature information** (`shopping.public_mcp_get_features.get`): Returns the canonical public CloudMedico feature page. It does not access account, tenant, clinical, patient, registration, billing, or chatbot data.
- **Pricing information** (`shopping.public_mcp_get_pricing.get`): Returns the canonical public CloudMedico pricing page. Pricing remains subject to the published page and market-specific qualifiers; the tool does not access account, tenant, clinical, patient, registration, billing, or chatbot data.
- **Frequently asked questions** (`shopping.public_mcp_get_faq.get`): Returns the canonical public CloudMedico FAQ page. It does not access account, tenant, clinical, patient, registration, billing, or chatbot data.
- **AI assistant connections overview** (`shopping.public_mcp_get_ai_assistant_connections.get`): Returns the canonical public CloudMedico AI assistant connections page. It does not access account, tenant, clinical, patient, registration, billing, or chatbot data.
