# Veytrix Catalog

Check CSV import limits and profiles, preview validation reports and inspect Veytrix product specs.

Hosted MCP server `https://veytrix.ca/mcp`, listed in the official MCP registry as `ca.veytrix/catalog`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **assess_csv_fit** (`shopping.catalog_assess_csv_fit.get`): Check whether an inventory, contact or order CSV fits the offline validator. Return required headers and file limits. Supply the profile and counts only, excluding the header from records. Never send files or rows.
- **list_products** (`shopping.catalog_list_products.get`): Find runnable offline CSV validation or PDF reference documents. Optionally filter by kind or exact capability. Return buyer fit, exclusions, prices in CAD cents, execution contract and product URLs.
- **preview_csv_report** (`shopping.catalog_preview_csv_report.get`): Preview a JSON validation report for an order CSV with a duplicate ID, an invalid date and a nonnumeric total. Uses a fixed sample. No upload.
