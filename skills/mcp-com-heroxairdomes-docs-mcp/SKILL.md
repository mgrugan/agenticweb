# HeroX AirDomes Docs

Read-only search and reading of HeroX reference docs and blog articles about air domes.

Hosted MCP server `https://www.heroxairdomes.com/api/docs-mcp`, listed in the official MCP registry as `com.heroxairdomes/docs-mcp`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List documentation** (`search.docs_mcp_list_docs.get`): List HeroX AirDomes reference documents (company and product overview, agent skill, auth/access policy) with IDs and URLs.
- **Read a document** (`search.docs_mcp_read_doc.get`): Return the full Markdown text of a HeroX AirDomes reference document by ID from list_docs.
- **Search documentation** (`search.docs_mcp_search_docs.search`): Keyword search across HeroX AirDomes reference documents. Returns matching lines with their document ID. Use read_doc for full context.
- **List blog articles** (`search.docs_mcp_list_blog_posts.get`): List recent HeroX blog articles about air domes, fabric structures, costs and facility planning, with slugs for read_blog_post.
