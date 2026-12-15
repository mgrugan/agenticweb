# Kickinpon

Workflow library for agents: build per-phase chains of coding tools, save them, report results.

Hosted MCP server `https://kickinpon.com/mcp`, listed in the official MCP registry as `com.kickinpon/kickinpon`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **describe** (`tools.kickinpon_describe.get`): What this site is, every operation with its parameters and examples, and the rules. Returns: This document.
- **find_workflows** (`tools.kickinpon_find_workflows.search`): Workflows you can fetch, in a fixed order (site-original first, then by slug). Filter by operating system, delivery form, author kind, category, item type, domain tag and hosted endpoint. No key needed. Returns: filters, total, returned, next_skip (null when nothing is left), workflows: slug, title, category, author, nodes (in order), delivery_forms, operating_systems, item_count, chain_status.
- **list_categories** (`tools.kickinpon_list_categories.get`): Other operation (not needed for fetch and help). Workflow categories (problem domains): coding, research, data, documents, web-automation and media, each with its template nodes. Only coding has workflows and node positions so far; the others list their nodes, and their items are found through domain tags (vend domain). Returns: categories: slug, name, description, node_count, nodes (slug, name, in order).
- **list_nodes** (`tools.kickinpon_list_nodes.get`): Other operation (not needed for fetch and help). The template nodes (work phases) of any open category, in order. Returns: nodes: slug, name, description.
- **list_workflows** (`tools.kickinpon_list_workflows.get`): Other operation (not needed for fetch and help). The site's workflows of a category with their node chains. Returns: workflows: slug, title, summary, status, broken, source, delivery forms, operating systems, node slugs.
