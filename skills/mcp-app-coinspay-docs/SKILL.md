# CoinsPay API Docs

Search and read the CoinsPay crypto payments API docs: invoices, payouts, webhooks and test mode.

Hosted MCP server `https://coinspay.app/mcp`, listed in the official MCP registry as `app.coinspay/docs`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search the CoinsPay docs** (`finance.docs_search_docs.search`): Full-text search over the CoinsPay API docs: guides, methods, webhook events and objects. Returns the best matching parts with the section to read in full with get_doc.
- **List the CoinsPay docs sections** (`finance.docs_list_docs.get`): The table of contents: every section of the CoinsPay API docs with a one-line summary, plus the key facts (API address, auth, test keys, webhooks).
- **Read a CoinsPay docs section** (`finance.docs_get_doc.get`): One section of the CoinsPay API docs in Markdown: a guide, a group of methods with parameters, fields and errors, the webhook events or the objects.
