# AIZona

Free, read-only Arizona ROC licensed-contractor directory for AI assistants.

Hosted MCP server `https://aizona.ai/mcp`, listed in the official MCP registry as `ai.aizona/directory`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Diagnose a home problem** (`search.directory_diagnose_home_issue.get`): Backward-compatible alias of get_safe_first_steps. Match a plain-language home problem to AIZona's guides: urgency, safety steps, trade and a suggested search. Every response includes life_safety_stop.
- **List home problem guides** (`search.directory_list_home_problem_guides.get`): List AIZona's reviewed /fix home-problem guides with trade, urgency, and canonical URL. No prices.
