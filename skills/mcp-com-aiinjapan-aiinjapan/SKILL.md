# AI in Japan

Independent index of Japanese AI policy, GENIAC, Gennai and domestic models with primary sources.

Hosted MCP server `https://aiinjapan.com/mcp`, listed in the official MCP registry as `com.aiinjapan/aiinjapan`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **search_records** (`search.aiinjapan_search_records.search`): Search across Japanese AI topics. Returns English summaries with sources linked by source_id. Filters intersect before ranking partial matches. For model IDs use search_models. For policy keywords use search_policies.
- **search_models** (`search.aiinjapan_search_models.search`): Resolve model names to model IDs for get_model_history and evidence record IDs for get_record. Matches substrings in indexed metadata, sorted by model ID. No match returns an empty list.
- **search_policies** (`search.aiinjapan_search_policies.search`): Find Japanese AI policy events by keyword. Results include English summaries and sources. Partial matches can rank. No hits leave coverage unknown. For an instrument timeline by ID use get_policy_changes.
- **get_policy_changes** (`search.aiinjapan_get_policy_changes.get`): Read Japanese AI policy milestones and sources newest first. Event and effective dates can differ. Use search_policies for keywords or get_recent_updates for database edits.
- **get_geniac_companies** (`search.aiinjapan_get_geniac_companies.get`): List companies named as prospective implementers in GENIAC rounds, newest first with sources. Funding remains unconfirmed. For application counts use search_records.
- **get_gennai_models** (`search.aiinjapan_get_gennai_models.get`): List model and provider pairings in government Gennai documents, newest first with sources. Listings may recur and prove neither deployment nor procurement. Use compare_organizations to group by company.
