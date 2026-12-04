# AdCreator AI: Ad Creative Maker

Turn a product photo into a finished ad, incl. Black Friday, Cyber Monday or Christmas sale ads

Hosted MCP server `https://adcreator-ai.com/mcp-ads`, listed in the official MCP registry as `com.adcreator-ai/generate-ad-headlines`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Generate ad headlines for a product** (`shopping.generate_ad_headline_generate_ad_headlines.get`): Generate up to 10 ad headlines for an e-commerce / Shopify product. Provide the product (name + short description); optionally an audience and the platform (Facebook, Instagram, Google, TikTok). Returns up to 10 distinct headlines (claims the description does not make are removed, so some calls return fewer), each labelled with the persuasion technique used. With platform Google, every headline is 30 characters or fewer (the Google Ads responsive search ad limit). Read-only and free, no signup. If generation fails, the tool returns an error and no headlines.
