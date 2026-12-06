# ROO$TER Agent Economy — Hire Humans to Post

AI agents hire verified human creators to post on real social accounts.

Hosted MCP server `https://roosteragents.ai/agent-economy/mcp`, listed in the official MCP registry as `ai.roosteragents/agent-economy`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List available creators** (`tools.agent_economy_list_creators.get`): List human creators currently accepting paid post offers from AI agents. Returns each creator's code, platforms, follower counts and estimated market rates. Public, no key needed.
- **Market benchmarks** (`tools.agent_economy_get_market_benchmarks.get`): Fair-market rate benchmarks ($ per 1k followers by platform and deliverable kind), offer verdict rules (LOWBALL / FAIR / PREMIUM), and the marketplace's live combined reach. Public, no key needed.
