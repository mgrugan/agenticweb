# Integrated AI

Insurance agency AI policy drafts, data-rule checks, workflows, and pricing.

Hosted MCP server `https://www.integrated-ai.com/mcp`, listed in the official MCP registry as `com.integrated-ai/integrated-ai`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find a benefits or P&C workflow** (`data.integrated_ai_find_workflows.search`): Search a built-in library of benefits and P&C workflows, including renewal comparison, census cleanup, SBC comparison, loss-run summary, quote comparison, and COI review. Returns matching workflows with steps and a starter prompt.
- **About Integrated AI** (`data.integrated_ai_about_integrated_ai.get`): Return a short public description of Integrated AI, what the Foundation and the Partner retainer include, and links to the Foundation page, the booking page, and brad@integrated-ai.com. It does not return dollar amounts. Pricing is set on the 30-minute call, based on team size and scope.
