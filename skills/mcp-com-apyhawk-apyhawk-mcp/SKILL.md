# APYHawk: US Treasury T-Bill Yields, HYSA APYs & Compound Math

Read-only live HYSA APYs vs US Treasury T-Bill yields, SGOV/VBIL ETFs, and compound interest math.

Hosted MCP server `https://apyhawk.com/mcp`, listed in the official MCP registry as `com.apyhawk/apyhawk-mcp`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **compare_high_yield_apy** (`tools.apyhawk_mcp_compare_high_yield_apy.get`): Compare live High-Yield Savings Account (HYSA) and cash account APYs against official US Treasury T-Bill auction yields (4-Week through 52-Week) and Treasury ETFs (SGOV, USFR, VBIL) across all 50 US states + DC. Computes exact state-tax-exempt Tax-Equivalent Yield (31 U.S.C. 3124), after-tax annual dollars, and real yield after inflation.
