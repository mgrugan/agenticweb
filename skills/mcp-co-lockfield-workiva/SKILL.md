# Lockfield for Workiva

Read-only Workiva checks: stale values, Wdata CSV loads, report tie-outs, Chains, XLSX import.

Hosted MCP server `https://lockfield.co/mcp`, listed in the official MCP registry as `co.lockfield/workiva`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find why a Workiva report value is stale** (`tools.workiva_trace_stale_value.get`): Check where a report cell stopped updating, from its published link through the data connection, Wdata query, dataset, and Chain. See which problems the evidence confirms and what still needs checking.
- **Check a CSV before loading it into Wdata** (`tools.workiva_validate_data_load.get`): Compare a CSV with the target Wdata table before upload. See bad rows, duplicate keys, totals, unmapped amounts, and any dataset import errors in the evidence you provide.
- **Check whether a Workiva report is ready** (`tools.workiva_check_report_readiness.get`): Compare reported figures with supporting schedules and check the evidence for source updates, reconciliations, exports, controls, and review. See what ties, what blocks sign-off, and what still needs proof.
- **Find why a Workiva Chain failed** (`tools.workiva_diagnose_chain_failure.get`): Check the latest Chain run and its environment. See which step failed, what logs or approvals you still need, and what to verify before a rerun.
- **Check an Excel workbook before Workiva import** (`tools.workiva_preflight_workbook_import.get`): Check an Excel workbook against Workiva Spreadsheet import limits. See which sheets or cells exceed a limit, whether the file structure passes inspection, and which workbook features to verify after import.
- **Find Workiva rules and recovery steps** (`tools.workiva_search_workiva_kb.search`): Look up public Workiva guidance for an error, data limit, or reporting question. Get matching rules, recovery steps, and links to the official documentation.
