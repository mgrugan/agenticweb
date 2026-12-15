# Backtest overfitting audit and pre-trade risk gate

Backtest audit, exit liquidity, break-even after costs, pre-trade risk gate, decision logs. x402

Hosted MCP server `https://trade-checks-api-production.up.railway.app/mcp`, listed in the official MCP registry as `app.railway.up.trade-checks-api-production/trade-checks`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Backtest audit: overfitting, look-ahead and baseline checks** (`tools.trade_checks_backtest_audit.get`): Audit a backtest or strategy result before trusting it. Checks: candidate vs no-trade, buy-and-hold and a control under the same costs (S1), net of costs (S2), open positions count as UNKNOWN not gains (S3), no look-ahead inputs (S5), out-of-sample blocks with an embargo (S6), evidence collapsed to independent units (days/sessions) with an exact sign test, flagging the trade-rows-look-significant trap (S8/S9), parameter provenance (S10), falsifier written before the test (S11) and minimum sample (S13). Send any subset; unsent rules are reported as not checked. Verdict: FAILS_STANDARD, CODE_CHE
