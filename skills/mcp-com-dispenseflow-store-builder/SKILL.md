# Dispense Flow

Build a white-label telehealth store from your AI assistant: theme, pages and a preview link.

Hosted MCP server `https://api.dispenseflow.com/mcp`, listed in the official MCP registry as `com.dispenseflow/store-builder`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **About Dispense Flow** (`shopping.store_builder_about_dispense_flow.get`): What Dispense Flow is, what it includes, its published pricing (Starter $99/mo, White Label $299/mo, Enterprise custom, no per-order fees) and how access works. No account needed.
- **Get site build rules** (`shopping.store_builder_get_build_rules.get`): The rules every store site on Dispense Flow follows: mobile responsive, accessible, SEO, GEO and AEO optimized, compliant copy, and the store's own brand only. Read and follow these before writing any page.
- **List block types** (`shopping.store_builder_list_block_types.get`): The blocks a store page is made of: each block's id, variants and content fields, the page kinds, and ai_section for your own HTML. Pass blockIds to get the full JSON schema of those blocks' content.
