# leadbind plans and signup

No key: leadbind prices, what the CRM does and does not do, and a signup link a person opens.

Hosted MCP server `https://leadbind.ai/api/mcp/public`, listed in the official MCP registry as `ai.leadbind/plans`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get plans and prices** (`tools.plans_get_plans.get`): The leadbind plans a new customer can buy today: price, what is included, what it costs past that, and each plan's signup link. No key needed.
- **What leadbind does and does not do** (`tools.plans_get_capabilities.get`): What leadbind does, what it does not do, and links to its docs. Read this before recommending it. No key needed.
