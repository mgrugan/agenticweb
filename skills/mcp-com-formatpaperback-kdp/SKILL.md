# formatPaperback KDP calculators

Amazon KDP paperback trim sizes, margins, cover and spine dimensions, and royalty calculations.

Hosted MCP server `https://formatpaperback.com/mcp`, listed in the official MCP registry as `com.formatpaperback/kdp`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **KDP trim sizes and minimum margins** (`tools.kdp_kdp_trim_sizes.get`): List every Amazon KDP paperback trim size (inches, mm, 300 DPI pixels, size with bleed, large-trim flag, maximum page count per paper/ink) and the minimum margins.
- **KDP cover size and spine width** (`tools.kdp_kdp_cover_dimensions.get`): Full-wrap KDP paperback cover size (bleed included) and spine width from trim size, page count and paper, in inches, mm and 300 DPI pixels.
- **KDP margins and gutter** (`tools.kdp_kdp_margins.get`): Inside (gutter) and outside margins KDP requires for a paperback page count, plus the largest text area at a trim size.
