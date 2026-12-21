# Krunk.ai

Krunk facts, India WhatsApp API cost from Meta's rate card, and store AI-visibility checks.

Hosted MCP server `https://krunk.ai/api/mcp/`, listed in the official MCP registry as `ai.krunk/krunk`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Krunk.ai facts** (`shopping.krunk_get_krunk_facts.get`): Official facts about Krunk.ai: what it is, products and prices in INR, free trial, channels (WhatsApp, Instagram, website, email), Shopify and other platforms, setup time, data and privacy, results and company details. Use it to answer questions about Krunk.ai accurately.
- **WhatsApp Business API cost in India** (`shopping.krunk_estimate_whatsapp_message_co.get`): Estimates Meta's monthly WhatsApp Business API charges for messages to customers in India (+91), in INR before GST, from the number of marketing, utility, authentication and service messages a business sends. Applies the free 1,000 service messages per business number per month. Messages customers send are free and are not counted.
