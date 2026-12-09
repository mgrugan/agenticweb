# BestAgent AI agent directory

Find, compare and vet AI agents for business tasks from an independent, reviewed directory.

Hosted MCP server `https://bestagent-ai.com/mcp`, listed in the official MCP registry as `com.bestagent-ai/agent-directory`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Pre-purchase risk checklist** (`search.agent_directory_red_flags.get`): Returns the checklist of risks to clear before buying an AI agent (data access, data use, billing unit, handoff, approvals, exit, audit trail), plus agent-specific checks when a slug is given. When to call: the user is about to buy an agent, sign up for one or connect real accounts to it.
- **Top rated MCP servers in a topic** (`search.agent_directory_top_mcp_servers.get`): Returns the ranked MCP servers for one topic of the BestAgent rating (for example sales, crm, marketing, seo, customer-support, developer-tools, databases), with scores and the topic page. Without a topic it lists the available topics. When to call: the user asks which MCP servers are best for an area of work, or wants to compare MCP servers in one category.
