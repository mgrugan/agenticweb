# BrickSolve

Size NY CRE loans, read BrickSolve market reports, and request live lender quotes.

Hosted MCP server `https://www.bricksolve.com/api/mcp`, listed in the official MCP registry as `com.bricksolve/bricksolve`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get a NY market report** (`tools.bricksolve_get_ny_market_report.get`): Use this when the user wants BrickSolve New York commercial real estate market reports. Call with no market to list published reports. Call with a market, and optionally a month, to return highlights, metrics, and the canonical bricksolve.com report URL. Reports currently cover Syracuse, Rochester, Buffalo, and Albany.
