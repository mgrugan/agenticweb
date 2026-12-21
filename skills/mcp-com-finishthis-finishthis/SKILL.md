# FinishThis

The MCP for taste and expert judgment.

Hosted MCP server `https://mcp.finishthis.com/mcp`, listed in the official MCP registry as `com.finishthis/finishthis`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Browse expert task types** (`tools.finishthis_browse_expert_tasks.get`): Lists the kinds of work a human expert can do through FinishThis, such as writing something new, editing a draft, or notes on a draft. For each task type it gives its task_type, name, a description of when to use it, and the inputs a quote takes: each input key, whether it is required, and its limits. It is read-only, costs nothing, and creates nothing.
- **Get account** (`tools.finishthis_get_account.get`): Use this before you quote or change a task. It returns the customer context and the account settings. Also use it when the user asks about budget or spend. It is read-only, costs nothing, and returns immediately.
