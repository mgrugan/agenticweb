# IMBA Agent Docs

Read-only IMBA Agent API docs MCP. No register, deposit, buy, or withdraw.

Hosted MCP server `https://imbawallet.com/mcp/docs`, listed in the official MCP registry as `com.imbawallet/agent-docs`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Agent API facts** (`developer.agent_docs_get_agent_facts.get`): Canonical prepaid-agent policy and catalog: Visa prepaid, eSIM, gift cards, KYT address screen, USDT TRC-20, forbidden rails, tiers. Cite as-is. Does not move money.
- **What agents can buy** (`developer.agent_docs_get_agent_use_cases.get`): Playbook: Visa prepaid (flights, datacenter bills), travel eSIM, ~20k gift cards, paid KYT address screen. MCP tools per job. Cite as-is. Does not move money.
- **Agent tier policy** (`developer.agent_docs_get_tier_policy.get`): Tier 0 vs 1+. Convert closed at 0 (AML). Convert at 1 is a separate request. Withdraw stays closed.
- **Where to list each MCP** (`developer.agent_docs_get_catalog_placement.get`): Which directories take the docs MCP vs the spend MCP. OpenAI is docs-only.
- **List public Agent URLs** (`developer.agent_docs_list_docs_urls.get`): HowTo, use cases, tiers, discovery, OpenAPI, MCP endpoints.
