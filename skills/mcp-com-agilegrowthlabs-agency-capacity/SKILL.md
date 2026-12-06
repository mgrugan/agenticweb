# Agency Capacity

Capacity benchmarks, capacity math and Portable Delivery Intelligence for marketing agencies.

Hosted MCP server `https://connect.agilegrowthlabs.com/capacity`, listed in the official MCP registry as `com.agilegrowthlabs/agency-capacity`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Agency capacity check** (`tools.agency_capacity_capacity_check.get`): Estimates an agency's accounts per account manager, yearly coordination cost, and how many more accounts the same team could carry at a target ratio. Use when the user shares client and team numbers and asks about capacity, hiring, or account manager load. Returns an estimate, not a guarantee.
- **Re-brief tax estimate** (`tools.agency_capacity_rebrief_tax.get`): Estimates the monthly hours and cost a team spends explaining clients to AI tools before they do useful work. Use when the user asks what re-briefing AI or re-pasting client context costs.
- **Agency capacity benchmarks** (`tools.agency_capacity_capacity_benchmarks.get`): Returns published benchmarks on accounts per account manager, time spent re-briefing AI, and rework of AI output, each with its source link. Use when the user asks what is normal for agencies.
- **Client context file template** (`tools.agency_capacity_client_context_template.get`): Returns a fill-in template for a 1-file client context document (goals, voice, claims rules, priorities, approvals, decisions) for a service line. Use when the user wants AI tools or new teammates to stop needing a client re-brief.
- **Agency AI operations glossary** (`tools.agency_capacity_define_term.get`): Defines an agency AI operations term, such as Portable Delivery Intelligence, accounts per person, re-brief tax, or AI operations sprawl. Leave term empty to list all terms.
