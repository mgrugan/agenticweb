# AISaaS Kit Documentation & Scaffolder MCP

Search AISaaS Kit docs, npm packages & 14 skills, and generate Cloudflare Workers setup scripts.

Hosted MCP server `https://aisaaskit.app/mcp`, listed in the official MCP registry as `app.aisaaskit/docs`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **search_docs** (`search.docs_search_docs.search`): Search AISaaS Kit docs pages, commercial capabilities, 14 official L0–L2 skills, pricing and FAQs by keyword.
- **list_packages** (`search.docs_list_packages.get`): List published AISaaS Kit npm packages and all 14 official L0–L2 aisaaskit-* coding-agent skills.
- **generate_agent_setup** (`search.docs_generate_agent_setup.get`): Generate verified one-command-per-line CLI setup commands and server/agent.ts snippets for a tool-first app.
