# APYHawk: US Treasury T-Bill Yields, HYSA APYs & Compound Math

Read-only live HYSA APYs vs US Treasury T-Bill yields, SGOV/VBIL ETFs, and compound interest math.

Hosted MCP server `https://apyhawk.com/mcp`, listed in the official MCP registry as `com.apyhawk/apyhawk-mcp`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **compare_high_yield_apy** (`tools.apyhawk_mcp_compare_high_yield_apy.get`): Compare live High-Yield Savings Account (HYSA) and cash account APYs against official US Treasury T-Bill auction yields (4-Week through 52-Week) and Treasury ETFs (SGOV, USFR, VBIL) across all 50 US states + DC. Computes exact state-tax-exempt Tax-Equivalent Yield (31 U.S.C. 3124), after-tax annual dollars, and real yield after inflation.
- **Compare After-Tax US T-Bill vs HYSA vs Treasury Money Market (4W/13W/26W)** (`tools.apyhawk_mcp_compare_after_tax_tbill_vs_h.get`): Year-end and ongoing after-tax cash arbitrage calculator comparing state-tax-exempt 4-Week, 13-Week, and 26-Week US Treasury Bills against taxable bank HYSAs and Treasury-only ETFs/MMFs (SGOV, USFR, VBIL) for CA, NY, NYC, NJ, MA, IL, OR, TX, FL, and all 50 states + DC. Returns exact after-tax dollars/year, extra cash kept vs HYSA, and break-even HYSA APY.
