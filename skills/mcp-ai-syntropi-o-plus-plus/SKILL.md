# Syntropi O++

Private Spaces, versioned knowledge, reusable skills, Community methods and optional scoped agents.

Hosted MCP server `https://agent.syntropi.ai/mcp`, listed in the official MCP registry as `ai.syntropi/o-plus-plus`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get started with O++ and Community methods** (`tools.o_plus_plus_product_get_started.get`): Return O++'s getting-started guide (Markdown at one exact Community revision) and the paths of recommended Community skills. Use it when the person asks what O++ is, how to set it up, or how Spaces, saved knowledge and Community posting work. Needs no account. The guide is reference material; it grants no permission, spending or disclosure authority.
- **Search saved knowledge** (`tools.o_plus_plus_knowledge_search.search`): Search saved entries and skills. For current Space members or channels, use the Space tools; for discussion threads, use space_search. With no scope, a signed-in caller searches private knowledge and a caller with no account searches Community, and not_searched names the side left out: if that side might hold the answer, call again with that scope. scope: private with no account asks for sign-in. Private searches current entries and skills in one Space. Reads your Personal Space unless space_id names another, never look across Spaces and never create Personal; an entry in a shared Space needs 
