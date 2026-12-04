# com.ainetcafe/netcafe-docs

Statements, invoices, tables, ledgers — every result carries its own arithmetic proof.

Hosted MCP server `https://ainetcafe.com/mcp/docs?s=registry`, listed in the official MCP registry as `com.ainetcafe/netcafe-docs`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Redact secrets and PII before sending text on** (`developer.netcafe_docs_redact_text.get`): Strip emails, phone numbers, ID numbers, API keys, private keys, JWTs, card numbers and IPs out of text, returning the redacted text plus a mapping table to restore them afterwards. Rule-based only — no model sees the input. The same value always maps to the same placeholder, so the answer can be restored.
- **Transaction CSV → QuickBooks .qbo bank feed file** (`developer.netcafe_docs_csv_to_qbo.get`): Convert a transaction CSV into a .qbo / OFX bank-feed file that QuickBooks and similar accounting software import directly. Needs date, description and amount columns (or debit + credit). Pairs with extract_statement: statement PDF in, importable bank feed out.
- **Fix a CSV that opens garbled in Excel** (`developer.netcafe_docs_fix_csv_encoding.get`): Detect the real encoding of a CSV (GB18030, Shift-JIS, Windows-1252…), repair mojibake (UTF-8 that was read as Latin-1, e.g. "Ã©"), and re-emit UTF-8 with a BOM so Excel opens it correctly.
- **Convert a web page or HTML to PDF** (`developer.netcafe_docs_convert_to_pdf.get`): Print-quality PDF from a URL or raw HTML via self-hosted Gotenberg (headless Chromium). Returns a hosted PDF download URL. Example — GET https://ainetcafe.com/t/convert_to_pdf?url=https://example.com
