# DPF Commerce

CSV edge cases and Parquet test fixtures with expected results for ETL testing and data validation.

Hosted MCP server `https://api.dpfcommerce.com/mcp`, listed in the official MCP registry as `com.dpfcommerce/commerce`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **DPF Commerce catalogue** (`data.commerce_dpf_etl_catalog.get`): Get the ETL corpus entry: version, formats, free sample and digest.
- **dpf_sample_demo** (`data.commerce_dpf_sample_demo.get`): Fixed ETL sample reference results. No upload or processing.
