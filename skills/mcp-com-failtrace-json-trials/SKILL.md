# Failtrace — AI Agent Cost & Recovery

Check photo and video consistency, reuse work and compare costs. Local SDK runs without MCP.

Hosted MCP server `https://api.failtrace.com/api/v3/mcp`, listed in the official MCP registry as `com.failtrace/json-trials`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search JSON failure trials** (`media.json_trials_search_failure_packs.search`): Free search by model, task and observed error. Local JSON experiments only. Returns aggregate counts and pack IDs. No prompt, code, key, wallet or purchase.
- **List supported trial tags** (`media.json_trials_list_failure_tags.get`): List supported model names, JSON tasks, verdicts and keyword aliases for filtering Failtrace trials.
- **Sync changed trial summaries** (`media.json_trials_sync_failure_packs.get`): Sync public trial summaries only. First call or reset: replace local records. Delta: apply added, updated and removed IDs. Unchanged: keep local data. Save cursor after applying. Optional format=compact reduces repeated keys. No purchases.
- **Check an HTTP retry** (`media.json_trials_check_retry.get`): Decide whether to repeat one HTTP request. Only read operations may wait and try again, up to 3 attempts total. No request is executed. Send status metadata only. Prefer the local JS guard in loops.
- **Inspect pack and optimizer** (`media.json_trials_inspect_bundle.get`): Inspect one 0.019 USDC trial pack with 100 duplicate guard claims and the optimizer, or list all. Compare measured pack bytes and exact JSON restoration before buying. No model quality or monetary savings guarantee. Read only.
- **Discover tools and current prices** (`media.json_trials_list_capabilities.get`): Get the live Failtrace tool catalog, current prices and integration URLs. Free. No inputs.
