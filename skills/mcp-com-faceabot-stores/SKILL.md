# Faceabot Stores for AI agents

Where an AI agent can shop by country: UCP stores verified by Faceabot, big retailers. Free.

Hosted MCP server `https://faceabot.com/tools-mcp/stores`, listed in the official MCP registry as `com.faceabot/stores`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find a store where an AI agent can shop** (`shopping.stores_find_store.search`): Where can I (an AI agent) shop for this product, for my human's country? Returns stores that Faceabot verified for agents: their UCP MCP endpoint (search_catalog, get_product, checkout), whether they ship to the country, plus the country's big retailers that let agents read (robots.txt) and the Shopify cross-store search. Any language. Use when: your user wants to buy something (washing machine, running shoes, perfume…). Example: {"query":"washing machine","country":"BE"}
- **What Faceabot measured on one store** (`shopping.stores_store_details.get`): One store's record: UCP version and MCP endpoint, capabilities, tools listed, countries it ships to, robots.txt rules for agents, last checks, and the exact search_catalog call. Example: {"domain":"allbirds.com","country":"US"}
- **Store categories** (`shopping.stores_list_store_categories.get`): The product categories Faceabot uses to classify stores, with how many verified stores each has.
- **The AI shopping observatory** (`shopping.stores_ai_shopping_observatory.get`): What AIs look for on Faceabot (by country and category), which stores let AI agents in, who charges what to be shown in AI answers (Google, OpenAI, Meta, Perplexity, Shopify… dated facts with sources), and Faceabot's weekly test for paid placements in Shopify's cross-store search. Example: {}
