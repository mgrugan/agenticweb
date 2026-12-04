# BookPal Bulk Catalog

Look up books for bulk orders: find a title, price a quantity, delivery window, quote link.

Hosted MCP server `https://mcp.bookpal.com/mcp`, listed in the official MCP registry as `com.bookpal/bulk-catalog`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search books** (`shopping.bulk_catalog_search_books.search`): Find books in the BookPal catalog by title, author or ISBN-13. Use it first when the buyer names a title or author; pass an ISBN-13 when known (a partial ISBN is refused). Returns up to 10 matches with format, minimum order, the per-copy price at the minimum order, and the book page url. No pagination: when truncated is true, add the author or more title words.
