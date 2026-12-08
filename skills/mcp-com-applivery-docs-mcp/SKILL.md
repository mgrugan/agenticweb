# com.applivery.docs/mcp

Search and read the public Applivery docs (MDM & app distribution). Read-only, no auth.

Hosted MCP server `https://docs.applivery.com/mcp`, listed in the official MCP registry as `com.applivery.docs/mcp`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Applivery documentation** (`search.mcp_search_docs.search`): Search the Applivery documentation by keyword or phrase. Returns matching pages with title, canonical URL, a highlighted snippet, docType ('guides' or 'api'), platform, breadcrumb and in-page headings. Use this first to discover pages, then read one with get_doc_page. For non-developer questions prefer docType 'guides'.
- **List Applivery documentation sections** (`search.mcp_list_doc_sections.get`): List the top-level documentation sections and landing pages from the site's curated index (llms.txt). Use for orientation, then drill in with search_docs or get_doc_page.
