# 1VR Skill Store

Search 3,000+ agent skills and look up factual pre-install audit signals before installing.

Hosted MCP server `https://1vr.com/mcp/skill-store`, listed in the official MCP registry as `com.1vr/skill-store`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **search_skills** (`shopping.skill_store_search_skills.search`): Search the 1VR Skill Store (83,000+ agent skills, each with factual pre-install audit signals) by task or keyword. Returns matching skills with install commands and audit summaries.
- **skill_status_feed** (`shopping.skill_store_skill_status_feed.get`): List recorded tier changes from the store audit log, newest first: which skills had their recorded audit tier change, the old and new tier, and whether a source change was rechecked at the same timestamp. Groups more than ten changes that share one timestamp into a single bulk entry. Facts only; this tool makes no judgement about any skill and certifies nothing. Also lists recall notices: recorded cases where a skill's source changed and its recorded tier flipped or new high-risk audit signals appeared, marked with type recall.
- **top_skills** (`shopping.skill_store_top_skills.get`): List the store's most-looked-up skills, ranked by recorded lookups: authenticated install fetches plus audit checks in the store API log (all-time counts, internal calls included). Each entry carries the skill's current audit tier and check time. Facts only; this tool makes no judgement about any skill and certifies nothing.
