# Claustr Docs

Search and read Claustr's company pages, developer docs, legal texts and blog posts. Read-only.

Hosted MCP server `https://claustr.com/mcp`, listed in the official MCP registry as `com.claustr/docs`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Claustr's documents** (`search.docs_search_claustr_docs.search`): Finds the Claustr documents that answer a question: company pages, developer docs, the pricing summary, legal texts and blog posts. Returns up to `limit` matches, best first, each with its id and a snippet near the match. Use this first when you have a question and do not know which document holds the answer.
- **List Claustr's documents** (`search.docs_list_claustr_docs.get`): Lists every Claustr document with its id, title and one-line description, without content: company pages, developer docs, the pricing summary, legal texts and blog posts. Use this to see what exists, or to get all documents of one kind (for example every blog post).
