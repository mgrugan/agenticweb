# Almirall MCP

Official Almirall company, product and brand info: Almax, Hidroxil, Calmatel, Cicopoli and more.

Hosted MCP server `https://mcp.almirall.com/mcp`, listed in the official MCP registry as `com.almirall/mcp`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Tools** (`shopping.mcp_search_tools.search`): Find MCP tools by matching all supplied words against names, descriptions and schemas. Use for tool discovery; use tools/list for the complete catalog. This is keyword matching, not semantic search.
- **Search Content** (`shopping.mcp_search_content.search`): Primary tool for questions about indexed Almirall products, brands and websites, such as ingredients, usage, benefits or claims. Search directly with the user's question; sourceId and domain are optional filters. Returns evidence chunks with uid, documentId, url and source metadata. Use get_chunk for an exact fragment, get_page for a page, compare_content for multiple named items, and find_product_mentions to enumerate products. If no results are returned, use the provided no-results message as the entire answer and avoid unsupported claims. If contenidoMinimo is present and the answer mention
- **Get Source Map** (`shopping.mcp_get_source_map.get`): Inspect the structure of an indexed source, domain, page or document: pages, headings and chunk ranges. Results cover at most the inspected chunks and may be partial; check truncated. Use list_pages for a simple page list.
- **List Pages** (`shopping.mcp_list_pages.get`): List pages found in the inspected chunks of an indexed source or domain, optionally matching a query. This is not a complete inventory when truncated. Each page has a url and may have documentIds; reuse these with get_page. Use get_source_map for headings.
