# com.mart402/extract

Web extraction, OCR (Japanese-strong), invoice and company data for AI agents. x402, no API key.

Hosted MCP server `https://mart402.com/mcp`, listed in the official MCP registry as `com.mart402/extract`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Mart402 catalog (products, prices, policies)** (`developer.extract_get_catalog.get`): Mart402 product catalog: all products, prices, payment config, error codes, rate limits. Free.
- **Search x402 services (Market402 index)** (`developer.extract_search_x402_services.search`): Search the Market402 verified index of the whole x402 economy by capability (e.g. 'ocr', 'market-data'). Every result is a real, probed resource with a measured 402 Score. Free.
- **Mart402 sample output** (`developer.extract_get_sample.get`): Free recorded sample response for a paid product (from real production runs, marked sample:true) - see the exact response shape before paying anything. Available: document-pipeline, enrich, extract, jp-bonus-net, jp-business-days, jp-company, jp-consumption-tax, jp-crypto-tax, jp-dependent-threshold, jp-mortgage, jp-overtime-wage, jp-payroll-net, jp-payroll-suite, jp-payslip-audit, jp-retirement-tax, jp-social-insurance, meal-vision, ocr, parse, pdf-info, pdf-merge, pdf-pages, portrait-analysis, report-pack, structured, style-profile, style-report, verify.
