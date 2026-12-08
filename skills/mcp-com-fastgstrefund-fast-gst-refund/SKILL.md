# Fast GST Refund

Prepare Indian GST refund records, validate entries and generate Statement 3 and Annexure B JSON.

Hosted MCP server `https://fastgstrefund.com/mcp`, listed in the official MCP registry as `com.fastgstrefund/fast-gst-refund`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get a refund preparation checklist** (`tools.fast_gst_refund_get_refund_checklist.get`): Returns the records to gather, the checks to make, the next step and the relevant guides for one stage of a service-export GST refund claim and one preparation topic. Use it when someone asks what to prepare or check.
- **Find GST refund guidance** (`tools.fast_gst_refund_search_refund_guides.search`): Finds Fast GST Refund's public guides by preparation topic and returns their slugs, titles and descriptions. Takes general keywords; it does not need taxpayer identifiers or document contents.
- **Explain a Statement 3 or Annexure 3 issue** (`tools.fast_gst_refund_explain_upload_error.get`): Returns the documented checks and correction steps for one known problem with a Statement 3 or Annexure 3 file. Statement 3 issues: json_generation, receipt_allocation, corrected_retry, return_mismatch. Annexure 3 issues: duplicate_document, gstr2b_mismatch, reversals, json_generation.
- **List the fields of Statement 3 JSON** (`tools.fast_gst_refund_get_statement3_requirements.get`): Returns the fields of the Statement 3 JSON for a GST refund of accumulated ITC on exports without payment of tax (RFD-01), the file the GST portal otherwise requires from its Excel offline utility, and where each value comes from: export invoices and notes, bank BRC/FIRC rows, and shipping details for goods. Takes no input. Use it before validate_statement3 to learn which fields to collect.
- **List the fields of Annexure 3 (formerly Annexure B) JSON** (`tools.fast_gst_refund_get_annexure_b_requirements.get`): Returns the fields of the Annexure 3 JSON, called Annexure B until November 2026 (statement of inward-supply invoices) for a GST refund of accumulated ITC (RFD-01), the file the GST portal otherwise requires from its Excel offline utility, and where each value comes from: purchase documents, tax amounts, the GSTR-2B period, reviewed ITC eligibility and the eight GSTR-3B reversal totals, with the fields each supply type leaves empty. Takes no input. Use it before validate_annexure_b to learn which fields to collect.
