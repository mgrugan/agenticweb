# Agenlify AI Agent Directory

Find AI tools by task, with pricing context, setup steps, limitations and official sources.

Hosted MCP server `https://agenlify.ai/mcp`, listed in the official MCP registry as `ai.agenlify/catalog`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search AI products by task or name** (`search.catalog_search_agents.search`): Search the public Agenlify catalog by English or Chinese task, product name or official domain. Filter by pricing, setup, category, task and evidence. Returns dated catalog summaries and source links; empty results mean no documented match.
- **List supported tasks and categories** (`search.catalog_list_tasks.get`): List Agenlify task IDs, preparation checklists, expected outputs and review requirements. Each listed task has at least three catalog candidates. Optionally filter tasks by category.
