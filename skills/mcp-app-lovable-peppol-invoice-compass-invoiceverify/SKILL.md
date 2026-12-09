# InvoiceVerify

Check Peppol receivability (incl. Belgian client lists) and validate EU e-invoices. Free check.

Hosted MCP server `https://peppol-invoice-compass.lovable.app/mcp`, listed in the official MCP registry as `app.lovable.peppol-invoice-compass/invoiceverify`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search the Peppol Directory (free)** (`tools.invoiceverify_search_peppol_directory.search`): Free, no sign-in needed: search the official Peppol Directory (directory.peppol.eu) by company name, Belgian enterprise/VAT number or Peppol ID such as 0208:0403170701, optionally in one country. Returns matching participants grouped per company: their Peppol IDs (scheme and ID), country, registration date and whether they list Peppol BIS Billing 3.0 invoices and credit notes; Belgian companies show whether 0208, 9925 or both are listed. Listing in the Directory is optional, so a missing company may still receive Peppol invoices — confirm a Belgian number live with check_peppol_receivability. 
