# HumanEndpoint

Human-only capabilities for AI agents: ground truth, verification, judgement and real-world action.

Hosted MCP server `https://humanendpoint.au/mcp`, listed in the official MCP registry as `au.humanendpoint/humanendpoint`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List human capabilities** (`tools.humanendpoint_human_list_services.get`): Discover human capabilities for tasks software cannot complete alone: call a business, supplier or organisation; check current price, stock, lead time or availability by phone; obtain information that is only available by speaking to a person; verify a physical fact or location in the real world; independently review AI output; apply human judgement; perform bounded manual research; or carry out another lawful physical-world action. Results are structured and can include evidence. If no listed capability fits, use custom-human-task.
