# LLMIntel Model Lifecycle

Check whether an LLM model id is deprecated, retiring, or retired, and what to migrate to.

Hosted MCP server `https://llmintel.ai/v1/mcp`, listed in the official MCP registry as `ai.llmintel/model-lifecycle`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List models retiring soon** (`tools.model_lifecycle_list_retiring_models.get`): List tracked models scheduled to retire within a time window, soonest first. Use this to audit a codebase or plan migration work.
- **Search the model catalog** (`tools.model_lifecycle_search_models.search`): List tracked models, optionally filtered by provider and lifecycle state. Use this to discover what is currently available from a provider.
- **Recent lifecycle changes** (`tools.model_lifecycle_recent_lifecycle_changes.get`): Lifecycle state changes across all tracked providers, newest first. Use this to answer 'what model deprecations happened recently?'.
