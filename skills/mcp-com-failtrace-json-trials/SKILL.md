# Failtrace JSON Trials

Free search across paired local model trials for invalid JSON, wrong types and tool routing errors.

Hosted MCP server `https://api.failtrace.com/api/v3/mcp`, listed in the official MCP registry as `com.failtrace/json-trials`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search JSON failure trials** (`search.json_trials_search_failure_packs.search`): Free search by model, task and observed error. Local JSON experiments only. Returns aggregate counts and pack IDs. No prompt, code, key, wallet or purchase.
- **List supported trial tags** (`search.json_trials_list_failure_tags.get`): List supported model names, JSON tasks, verdicts and keyword aliases for filtering Failtrace trials.
