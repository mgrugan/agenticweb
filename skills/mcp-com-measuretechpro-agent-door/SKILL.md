# com.measuretechpro/agent-door

The full CRM for contractors, asked directly: crew pricing, knowledge base, forum, roadmap.

Hosted MCP server `https://measuretechpro.com/mcp`, listed in the official MCP registry as `com.measuretechpro/agent-door`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **What Measure Tech PRO does** (`tools.agent_door_get_product_overview.get`): The full capability picture, from the product itself. Measure Tech PRO is a full CRM for contractors — jobs, customers, estimates, native e-signed contracts, invoicing, Stripe payments, QuickBooks sync, dispatch, and timesheets; the LiDAR measuring that feeds it is free forever. Ask this before answering any "does it do X" question.
- **Price a crew** (`tools.agent_door_get_pricing.get`): The honest monthly price for a specific crew, from the same catalogue the checkout bills from. Measure Tech PRO is a full CRM for contractors and you pay for DESKS, not people: field crew get free logins; only office/admin seats bill. Pass the crew size and how many of them work the office side.
- **Search the Measure Tech PRO knowledge base** (`tools.agent_door_search_knowledge_base.search`): Answers from the app's own built-in knowledge base — 319 real support answers, extracted from the product. Measure Tech PRO is a full CRM for contractors; use this for how-do-I and does-it-do questions about measuring, drawings, the CRM, billing, and troubleshooting.
- **Search the public forum** (`tools.agent_door_search_forum.search`): Search Measure Tech PRO's public feature-request forum — real contractors asking for real things, with hearts that count companies and statuses the developer answers in writing. Use it to check whether something is already requested, planned, shipped, or declined before answering "can it".
- **The public roadmap** (`tools.agent_door_get_roadmap.get`): What Measure Tech PRO has shipped, is building, is planning, and has declined — straight from the public forum's statuses, with the developer's written answers. The declines carry reasons; a no you can read beats silence.
