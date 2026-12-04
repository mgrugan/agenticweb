# FactoGraph

Memory for AI agents: facts a person approved, each with a link, and answers that cite them.

Hosted MCP server `https://api.factograph.app/api/mcp`, listed in the official MCP registry as `app.factograph/factograph`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Read a store's manual** (`tools.factograph_getmanual.get`): The store's manual - how to run its steps and cite its facts - and what it holds: how many facts, from which sources. Read it before the store's other tools, and follow it.
- **List every fact** (`tools.factograph_listfacts.get`): Every fact in the store, numbered, each number a link to the fact. Cite a fact as its number with its link, [F3](<link>).
