# ATO Tax Invoice Checker API

Check Australian tax invoices against the ATO tax invoice requirements, with cited results.

Hosted MCP server `https://ato-tax-invoice-checker.steve-cc1.workers.dev/mcp`, listed in the official MCP registry as `au.com.policyworks/ato-tax-invoice-checker`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Check an Australian tax invoice** (`developer.ato_tax_invoice_chec_check_ato_tax_invoice.get`): Check Australian tax invoice fields against ATO requirements and return a compliance report with citations. Each check uses one free check or prepaid credit.
