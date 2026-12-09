# NL Ledger

NL provincial and federal spending records, each with its source. Addresses do not locate work.

Hosted MCP server `https://nlledger.ca/mcp`, listed in the official MCP registry as `ca.nlledger/nl-ledger`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Pay by employer** (`tools.nl_ledger_get_pay.get`): Published pay above $100,000 by employer and calendar year, people, common titles, overtime and severance. Missing lists are not zero; this is not total payroll. Omit employer to list employers. Individuals use search_records.
- **Public body records** (`tools.nl_ledger_get_body.get`): A public body's reported values by year and source, and largest suppliers, matching its page. Award values are not payments; overlapping and federal sources stay labelled. Omit name to list bodies.
- **Employment income tax receipt** (`tools.nl_ledger_tax_receipt.get`): Estimate provincial income tax on annual employment income and illustrate department spending shares, using the receipt page's assumptions. Not a personal tax assessment or a trace of your tax payments.
- **Totals and rankings** (`tools.nl_ledger_get_totals.get`): Full-record totals or rankings filtered by supplier, named buyer, year or source. Groups by supplier, buyer/department, year or source, separately by source and currency with overlap exclusions. Awards are not payments; use get_department for program spending. No paginated-search sums.
