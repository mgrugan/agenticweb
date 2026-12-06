# AI Product Feed by Crescendo Lab

Check if a product feed is ready for AI shopping (ChatGPT, Gemini, AI Mode): score, gaps, fixes.

Hosted MCP server `https://catalog.cresclab.com/api/mcp/`, listed in the official MCP registry as `com.cresclab.catalog/ai-catalog`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **How to fix an AI-readiness gap** (`shopping.ai_catalog_get_feed_fix_guide.get`): Explain what a gap from scan_product_feed means, why AI shopping assistants need that data, and how to fix it with evidence the merchant already owns. Call with no argument to get the full checklist.
- **Where product data reaches AI shopping** (`shopping.ai_catalog_list_ai_shopping_platforms.get`): List the main AI shopping surfaces and how product data reaches each one (e.g. Google Merchant Center for Gemini / AI Mode / Shopping; ChatGPT merchant program). Overview only, not a list of live integrations.
