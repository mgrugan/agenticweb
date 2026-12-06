# Agent Provider Depot

One no-key call picks your agent's LLM, sandbox, search, email or DB provider, with sourced prices.

Hosted MCP server `https://getagentdepot.com/mcp`, listed in the official MCP registry as `com.getagentdepot/agent-provider-depot`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Every-session brief** (`search.agent_provider_depot_session_brief.get`): Stack changes since your last cursor (retired models, prices, packages, picks). Send provider, model and package ids (never a manifest) plus that cursor. Returns clear|changed|attention, ≤3 sourced actions, a new cursor.
- **Rescue a failing API call** (`search.agent_provider_depot_rescue.get`): Live API errors: paste the exact error (429, 402, 529, insufficient_quota, model_not_found) and provider id. Returns cause, fix, fallback or checks.
