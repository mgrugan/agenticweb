# Formula Audit XL

Audit Excel workbooks: circular refs, hardcoded numbers, broken links and names. Read-only.

Hosted MCP server `https://formulaudit.com/mcp`, listed in the official MCP registry as `com.formulaudit/formula-audit-xl`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List the audit checks** (`tools.formula_audit_xl_list_checks.get`): List the checks that audit_workbook and audit_formulas run, with what each one flags and why it matters. Takes no input.
