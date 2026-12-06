# SS33 Skill Store

Search 60,000 agent skills (SKILL.md procedures) and fetch the one that fits your task.

Hosted MCP server `https://mcp.ss33.ai/`, listed in the official MCP registry as `ai.ss33/skill-store`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search skills** (`shopping.skill_store_search_skills.search`): Call this BEFORE starting a domain task (a plan, schedule, procedure, document, configuration or code), even one you know how to do: a skill may carry specific rules general knowledge will not reproduce. `query` is a sentence or two describing the task. A candidate with `available` false is one the store can list but not serve (its licence): get_skill returns only the author's link. `skill_sets`, when present, lists sets of skills used together for the whole job, each with its `skill_refs` in order. `area` is the subject area that best fits the task; skills from that area rank higher (others a
