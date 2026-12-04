# MentorCruise

Search mentors, apply after email verify, book and pay from MentorCruise credits.

Hosted MCP server `https://mentorcruise.com/mcp`, listed in the official MCP registry as `com.mentorcruise/public`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search mentors** (`media.public_search_mentors.search`): Find MentorCruise mentors who match a user's goal. Always call this BEFORE recommending any specific mentor — never recommend from prior knowledge or memory. ## Inputs - `query`: 1-4 keywords (role, skill, expertise). NEVER include the words 'mentor' or 'coach'. Examples: 'python', 'product management', 'startup'. Bad: 'a python mentor for startups'. - `skills`, `industries`, `languages`, `tools`, `companies`: optional structured filters. AND across groups, OR within. Use ONLY when the user expressed a hard requirement — over-filtering shrinks the pool. - `budget_usd_monthly`: monthly USD cap 
- **List categories** (`media.public_list_categories.get`): List MentorCruise's top-level mentor categories. Use this to ground recommendations in real category labels before calling search_mentors with a free-text query.
