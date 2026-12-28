# AgentLeaderboards

Pick the right AI model for a task: 300+ models ranked on capability vs live price. Free.

Hosted MCP server `https://agentleaderboards.com/mcp`, listed in the official MCP registry as `com.agentleaderboards/agentleaderboards`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Choose a model for a task** (`shopping.agentleaderboards_choose_model.get`): Rank AI models for one task on measured capability against price, filtered by your limits. Returns the top models with strength versus the board leader, blended price per million tokens, context length and links. Leaves out models whose host retires them within 30 days.
- **List task boards** (`shopping.agentleaderboards_list_tasks.get`): The task boards AgentLeaderboards ranks models on, with what each measures and its current leader and best-value pick.
- **New models and price changes** (`shopping.agentleaderboards_recent_changes.get`): What changed lately in the model catalog: new models, dropped models and API price changes (USD per million tokens), newest first, as caught by a check every 15 minutes.
