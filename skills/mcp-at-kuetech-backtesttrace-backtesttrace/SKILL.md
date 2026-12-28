# BacktestTrace

Read-only reconciliation of fictional paper fills, allocated fees and audit exceptions.

Hosted MCP server `https://backtesttrace.kuetech.at/mcp`, listed in the official MCP registry as `at.kuetech.backtesttrace/backtesttrace`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **describe_dataset** (`tools.backtesttrace_describe_dataset.get`): Describe the fixed synthetic paper ledger and its coverage.
- **get_audit_summary** (`tools.backtesttrace_get_audit_summary.get`): Deterministic matched-fill reconciliation; explicitly excludes unresolved records.
- **get_audit_exceptions** (`tools.backtesttrace_get_audit_exceptions.get`): Return bounded synthetic data-quality exception references.
- **explain_cost_drag** (`tools.backtesttrace_explain_cost_drag.get`): Explain gross, allocated same-currency fees, and net for matched paper sells; not slippage or funding.
- **check_data_quality** (`tools.backtesttrace_check_data_quality.get`): Count duplicates, missing fill assumptions and unmatched sells in the fixed paper fixture.
- **validate_backtest** (`tools.backtesttrace_validate_backtest.get`): Give bounded historical audit limitations and whether the fixture reconciles completely; no strategy advice.
