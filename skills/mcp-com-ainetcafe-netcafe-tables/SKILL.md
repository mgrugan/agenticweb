# com.ainetcafe/netcafe-tables

Messy spreadsheets in, clean checkable tables out. Every result carries its arithmetic proof.

Hosted MCP server `https://ainetcafe.com/mcp/table?s=registry`, listed in the official MCP registry as `com.ainetcafe/netcafe-tables`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Transaction CSV → QuickBooks .qbo bank feed file** (`tools.netcafe_tables_csv_to_qbo.get`): Convert a transaction CSV into a .qbo / OFX bank-feed file that QuickBooks and similar accounting software import directly. Needs date, description and amount columns (or debit + credit). Pairs with extract_statement: statement PDF in, importable bank feed out.
- **Messy CSV → tidy CSV, with a report of every change** (`tools.netcafe_tables_clean_table.get`): Tidies a spreadsheet export: removes duplicate rows, trims whitespace (half-width and full-width — Chinese exports are full of ), unifies the half-dozen ways a cell can say "empty" (NA / null / - / 无), drops empty rows and columns, and can split one column into several. Returns the cleaned CSV plus exactly what changed: rows in, rows out, duplicates removed, cells trimmed per column. It can also transpose rows/columns and unpivot a wide table into a long one. The row arithmetic is verified in code — if in − removed ≠ out, the response says so instead of handing back a table nobody can check. U
- **Several CSVs → one, columns unioned, row counts proven** (`tools.netcafe_tables_merge_tables.get`): Combines up to 20 CSVs into a single table. Headers do not have to match: columns are unioned and a file missing a column contributes blanks for it, so rows never shift silently — the failure mode that makes hand-merged spreadsheets untrustworthy. Reports each source file row count and checks in code that they sum to the merged total. Use for monthly exports, per-store sheets, or any set of files with the same subject but drifting headers.
- **Fix a CSV that opens garbled in Excel** (`tools.netcafe_tables_fix_csv_encoding.get`): Detect the real encoding of a CSV (GB18030, Shift-JIS, Windows-1252…), repair mojibake (UTF-8 that was read as Latin-1, e.g. "Ã©"), and re-emit UTF-8 with a BOM so Excel opens it correctly.
