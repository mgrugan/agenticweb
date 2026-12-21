# DecimalAI Skill Intelligence

Read-only public skill benchmark evidence, quality scores, rankings, and role packs.

Hosted MCP server `https://api.decimal.ai/mcp`, listed in the official MCP registry as `ai.decimal/skill-intelligence`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search public skill evidence** (`tools.skill_intelligence_search_skill_evidence.search`): Search metadata for a short, non-confidential legitimate productivity topic. Returns passed-review public skill evidence, measured model, lift, evidence counts, quality score and links. Null means unavailable, not zero. No skill contents or downloads. Args: topic: Generic public topic, 2–100 characters. Never send code or personal data. limit: Number of records, 1–8. category: Optional exact public category slug. Omit when unknown.
- **Rank public skill evidence** (`tools.skill_intelligence_rank_skill_evidence.get`): Catalog rankings by quality, positive lift, or token efficiency. Optionally restrict to an exact public category. Returns the first rows of the ranking (its first 50 scanned) that passed review and carry the evidence the ranking needs, with the server's original ranks preserved; it is not a comprehensive head-to-head comparison. Efficiency requires nonnegative correctness lift on the reported benchmark. Args: axis: quality for SkillScore, lift for positive improvement, efficiency for token savings. category: Optional exact public category slug. Omit when unknown. limit: Number of records, 1–8.
- **List agent packs** (`tools.skill_intelligence_list_packs.get`): List the public role packs: starting sets of skills for one kind of agent. Returns each pack's exact slug, name, short description and page link. Use inspect_pack with a slug to see its starter skills' evidence.
