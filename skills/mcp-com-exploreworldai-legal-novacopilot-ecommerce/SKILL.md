# NovaCopilot E-commerce & digital retail

Deterministic e-commerce compliance: obligations, risks, sanctions and actions.

Hosted MCP server `https://legal.exploreworldai.com/api/public/mcp/ecommerce`, listed in the official MCP registry as `com.exploreworldai.legal/novacopilot-ecommerce`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List EU articles** (`shopping.novacopilot_ecommerc_novacopilot_list_eu_articles.get`): Browse article numbers, headings and permanent NC-IDs across 35 EU acts with stored article text and open receipt checks. Receipt coverage varies by article and language; unverified content stays marked not verified yet. Use the returned act and article for a source-bound follow-up. For a full register node, find its id with search and read it with fetch.
