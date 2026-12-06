# Book Preflight

Spine width, full cover size and print specs for Amazon KDP, IngramSpark and Lulu books.

Hosted MCP server `https://mcp.pdfdocpreflight.com/mcp`, listed in the official MCP registry as `com.pdfdocpreflight/book-preflight`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Print platform specs** (`media.book_preflight_get_platform_specs.get`): Use this when an author asks what Amazon KDP, IngramSpark or Lulu require for a print book: available trim sizes, interior bleed, margin and gutter minimums, page-count limits by binding and paper, spine-text minimum, and file rules (embedded fonts, 300 DPI images, file size, color, no encryption). Returns the platform's full requirement list with links to its official documentation.
- **Spine width calculator** (`media.book_preflight_calculate_spine_width.get`): Use this when an author asks for a book's spine width for KDP, IngramSpark or Lulu, or whether their book is thick enough for spine text. Takes the interior page count, binding and paper; returns the width in inches and mm, the formula used, the spine-text rule and a link to check it on pdfdocpreflight.com. For the full cover size, use calculate_cover_size instead.
