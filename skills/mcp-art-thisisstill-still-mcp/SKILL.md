# STILL

Open museum images with rights evidence, artwork credits, citations, print and framing calculators.

Hosted MCP server `https://still-mcp.still-limit-c6ac.workers.dev/mcp`, listed in the official MCP registry as `art.thisisstill/still-mcp`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **STILL tools and supported formats** (`tools.still_mcp_still_get_capabilities.get`): List connected modules, formats and languages. For example, call with {} to check MLA support.
- **Open Art Finder sources** (`tools.still_mcp_still_get_art_sources.get`): List museum availability and source-specific rights rules. For example, call with {} to choose an available institution for search.
- **Find a STILL practical guide** (`tools.still_mcp_still_find_guide.search`): Find published STILL guidance and related tool links. For example, query="mat overlap" or query="50 × 70 см", locale="uk". Omit query to browse. Use a calculator for measurements.
- **Find STILL coloring pages** (`tools.still_mcp_still_find_coloring_pages.search`): Find STILL coloring pages. Free pages return direct PDF and PNG files with their terms of use; paid pages return the page where they can be bought. For example, query="flower", audience="kids", size="letter". Omit query to browse.
