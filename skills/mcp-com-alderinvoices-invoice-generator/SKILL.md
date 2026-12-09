# Alder Invoices

Free invoice drafts, templates and direct PDF generation for AI agents. No account needed.

Hosted MCP server `https://alderinvoices.com/mcp`, listed in the official MCP registry as `com.alderinvoices/invoice-generator`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List invoice templates** (`tools.invoice_generator_list_invoice_templates.get`): List five editable sample invoices: hourly consulting, retainers, milestones, contractor labor/materials and deposit requests. Example rates in USD cents, not pricing advice. No account needed.
- **Prepare an invoice from a template** (`tools.invoice_generator_prepare_invoice_template.get`): Select a template by ID and add sender, customer and dates. Returns invoice JSON, calculated totals and an editable builderUrl. Example amounts need review. Nothing stored or sent.
