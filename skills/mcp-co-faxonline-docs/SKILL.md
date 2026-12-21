# Fax Online Documentation

Search Fax Online guides and check public file requirements without an account.

Hosted MCP server `https://faxonline.co/api/docs/mcp`, listed in the official MCP registry as `co.faxonline/docs`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find a Fax Online guide** (`search.docs_search_fax_guides.search`): Find public help and developer guides by topic. Returns Markdown resource URIs, titles and summaries.
- **Check document requirements** (`search.docs_get_fax_document_requirement.get`): Check which files Fax Online accepts and how many files, bytes and pages a fax can include. Takes no files or recipient details.
