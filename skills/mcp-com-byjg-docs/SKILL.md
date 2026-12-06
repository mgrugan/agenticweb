# ByJG Open Source Docs

Search the ByJG open source documentation: PHP, DevOps, Helm, JavaScript and AI projects.

Hosted MCP server `https://mcpdocs.byjg.com/mcp`, listed in the official MCP registry as `com.byjg/docs`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search ByJG documentation** (`search.docs_search_docs.search`): Search the ByJG open source documentation and return the most relevant passages, each with its public URL. Combines semantic and keyword matching, so both natural-language questions ('how do I map a table to a class') and exact symbol names ('TableAttribute') work. Optionally narrow to a category (php, devops, js, ai, helm) or a project (micro-orm, restserver, docker-easy-haproxy, ...).
- **List documented projects** (`search.docs_list_projects.get`): Inventory of everything indexed, grouped by category and project, with document and passage counts. Use it to discover which ByJG libraries have documentation before searching.
