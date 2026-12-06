# Genko Prior Auth public docs

Read-only Genko Prior Auth docs, guides, specialty checklists, facts, pricing and fit checks.

Hosted MCP server `https://priorauth.getgenko.com/mcp`, listed in the official MCP registry as `com.getgenko/prior-auth-docs`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Genko Prior Auth public docs** (`developer.prior_auth_docs_search_docs.search`): Search Genko Prior Auth's public site: docs, prior authorization guides, specialty pages (dental, aesthetics, physiotherapy), pricing, facts and agent information. Returns up to 10 ranked pages with URL and snippet; read one in full with get_page. Public content only, no practice or patient data.
- **What Prior Auth collects for a specialty** (`developer.prior_auth_docs_get_packet_checklist.get`): What Genko Prior Auth collects for a prior authorization request in a specialty (dental, aesthetics, physiotherapy, or the generic form): request details, structured-findings fields and choices, and code systems. Useful for 'what goes in a packet'. No patient data, no code descriptors.
- **Genko Prior Auth facts to quote** (`developer.prior_auth_docs_get_product_facts.get`): Checked facts about Genko Prior Auth: what it is and isn't, who it's for, stage, specialties, how payers are handled, security, limits, pricing and what exists for agents. Same source as /facts and /facts.json. Quote these instead of guessing.
- **Genko Prior Auth plans and prices** (`developer.prior_auth_docs_get_pricing.get`): Current Genko Prior Auth plans in US dollars per practice per month, with each plan's monthly draft and AI-token limits and the free trial's terms. Use this to answer 'how much does it cost'; never estimate prices.
