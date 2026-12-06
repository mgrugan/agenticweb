# ae.brainy/brainy-48

Custom, model-agnostic AI automation. Free 48h diagnosis, receipts-to-Excel.

Hosted MCP server `https://48.brainy.ae/mcp`, listed in the official MCP registry as `ae.brainy/brainy-48`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List Brainy 48 automations** (`tools.brainy_48_list_automations.get`): List catalogue automations, prices and estimated delivery days in UAE or Spain.
- **Estimate the diagnosis schedule** (`tools.brainy_48_estimate_diagnosis.get`): Compare interview schedules and see what the free diagnosis includes and who qualifies.
- **Get a free diagnosis link** (`tools.brainy_48_request_free_diagnosis.get`): Get the conditions and a pre-filled WhatsApp link for the user to open.
- **Turn receipts into a free Excel spreadsheet** (`tools.brainy_48_receipts_to_spreadsheet_free.get`): Get the free receipt-to-Excel page, its limits and privacy details. Direct users to upload on the page.
- **Compare AI seats with your own automation** (`tools.brainy_48_compare_ai_seat_costs.get`): Compare 12-month AI seat and automation costs in USD, AED and EUR. Estimates use the AED or EUR catalogue price. Token counts per run are optional.
