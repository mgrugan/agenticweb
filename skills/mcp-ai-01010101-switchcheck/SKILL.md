# SwitchCheck·开关凭证 (01010101.ai switch)

Read-only AI setting switch self-check and observed-state records. Not a certification.

Hosted MCP server `https://switch.01010101.ai/mcp`, listed in the official MCP registry as `ai.01010101/switchcheck`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **list_switches** (`tools.switchcheck_list_switches.get`): List the AI setting switches worth checking for one service (training opt-out, memory, data sharing, history retention) from a static offline knowledge base. Use it first when the task is 'which settings exist for this service'; use verify_checklist instead for the step-by-step inspection, and make_state_record to record what was actually seen. Returns each switch with a description, a checked-on date and a verified official documentation link or an explicit no-link status with reason; read-only, it verifies and certifies nothing.
- **verify_checklist** (`tools.switchcheck_verify_checklist.get`): Return an ordered self-check checklist for inspecting AI setting switches on one service. Use it when the task is 'how do I check whether training/memory/sharing is off'; use list_switches instead for just the switch names, and make_state_record afterwards to register the result. Returns numbered steps and tips; guidance only, it does not verify any setting.
