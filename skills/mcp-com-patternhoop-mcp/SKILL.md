# PatternHoop

DMC thread colours, colour matching, cross-stitch pattern sizes and the cross-stitch blog.

Hosted MCP server `https://patternhoop.com/api/mcp`, listed in the official MCP registry as `com.patternhoop/mcp`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List DMC threads** (`tools.mcp_list_dmc_colors.get`): List DMC stranded cotton colours (489 in total), optionally by colour family or by a search in the number and name.
- **Finished size, fabric and floss for a pattern** (`tools.mcp_pattern_size.get`): For a cross-stitch pattern of width × height stitches on Aida 11, 14, 16 or 18: the finished size in cm and inches, the piece of fabric to cut (5 cm spare on each side) and how many full stitches one 8 m skein covers with 2 strands.
- **Search the cross-stitch blog** (`tools.mcp_search_articles.search`): Search PatternHoop blog articles about cross-stitch (choosing photos, Aida fabric, threads) in any of the seven site languages. Returns titles, summaries and links; every article page also answers Accept: text/markdown.
