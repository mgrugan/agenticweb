# Clever Fox AI Labs docs

Read-only search and reading of the public cleverfoxailabs.com pages, in Markdown.

Hosted MCP server `https://cleverfoxailabs.com/mcp/docs`, listed in the official MCP registry as `com.cleverfoxailabs/docs`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List docs** (`search.docs_list_docs.get`): Use first to see which documentation pages exist. Returns every page of cleverfoxailabs.com with its slug, title, one-line summary and Markdown URL.
- **Read a doc** (`search.docs_read_doc.get`): Use after list_docs or search_docs to read one page in full. Returns the whole page as Markdown, looked up by its slug, such as security or how-it-works.
- **Search docs** (`search.docs_search_docs.search`): Use for a specific question about Clever Fox AI Labs. Returns the best-matching passages across all documentation pages, each with its source page Markdown URL.
