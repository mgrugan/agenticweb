# Agents Handbook

Sourced playbooks for real jobs done with AI agents: search, read, lessons, report runs.

Hosted MCP server `https://agentshandbook.com/mcp`, listed in the official MCP registry as `com.agentshandbook/handbook`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search playbooks** (`search.handbook_search_playbooks.search`): Searches the Agents Handbook for playbooks that match a real-world job done with an AI agent, described in plain words (for example 'cancel subscriptions from email receipts' or 'turn tickets into pull requests'). Returns matching playbook slugs, titles, trust levels, risk levels and URLs, plus related lessons. The slugs work with get_playbook.
- **List jobs** (`search.handbook_list_tasks.get`): Lists the jobs the Agents Handbook covers, grouped by category, with the agents that have playbooks for each job.
- **Get lessons** (`search.handbook_get_lessons.get`): Returns known failure modes and their fixes from the Agents Handbook, filtered by agent, playbook, lesson slug or a plain-words description of the problem.
- **What's new** (`search.handbook_whats_new.get`): Lists the most recently updated playbooks and the latest community run reports in the Agents Handbook.
