# Grid904

Source-linked compute and financial data. Free MCP discovery; paid datasets through x402 USDC.

Hosted MCP server `https://api.grid904.com/mcp`, listed in the official MCP registry as `com.grid904.api/grid904`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find compute intelligence datasets** (`data.grid904_list_compute_datasets.get`): Search the inference, model, hardware, semiconductor, infrastructure and company-financial snapshot catalog. Returns exact grains, coverage, availability, prices and paid URLs; no paid records. Free.
- **Find ready physical filing documents** (`data.grid904_list_filing_documents.get`): Free, read-only metadata for verified ready physical filings. Returns document IDs, titles, canonical company IDs, dates, byte sizes, media types and paid document paths (purchase_path). Filter by company_id and follow pagination.next_cursor. Does not return file contents or grant paid access; no payments, wallet signatures or downloads are performed. File retrieval requires a separate authorized x402 HTTP request.
- **Inspect reviewed report data** (`data.grid904_list_reviewed_report_data.get`): Free inventory of report claims, separately sourced corrections, candidate audit dispositions and evidence sources. Shows verification classifications and paid page URLs, without returning paid records.
- **Inspect reviewed research datasets** (`data.grid904_list_reviewed_research.search`): Free metadata for the audited research release: table grains, source qualifications, fact or estimate classifications, page counts, schemas and available paid URLs. Returns no paid records.
- **Find a bank or public company** (`data.grid904_search_entities.search`): Resolve a bank or company name, stock ticker, FDIC certificate, SEC CIK or county name to the identifiers the paid data routes need. Free. Returns matches with the URLs and prices of the routes that hold data for each one.
- **List paid data routes with prices** (`data.grid904_list_routes.get`): List every data route with its price in USD, a one-line summary and a ready-to-call example URL. Free. Optionally filter by category.
