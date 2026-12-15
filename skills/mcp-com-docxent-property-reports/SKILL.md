# DocXent Property Reports

Property verification reports for India from government records: owners, loans, court cases, maps.

Hosted MCP server `https://docxent.com/api/mcp`, listed in the official MCP registry as `com.docxent/property-reports`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Coverage and report contents** (`tools.property_reports_get_coverage.get`): What a DocXent Property Report contains, which regions and record types are covered today, turnaround, price and limits. No API key needed. Call this first if unsure whether a property can be checked.
- **Pricing** (`tools.property_reports_get_pricing.get`): DocXent Property Report prices in INR for API and agent orders, by volume tier. No API key needed.
- **Districts, talukas and villages** (`tools.property_reports_list_places.get`): Lists valid place names for orders in Maharashtra. With no arguments returns districts; with district returns talukas; with district and taluka returns villages. No API key needed.
- **Sample report** (`tools.property_reports_get_sample_report.get`): Links to a masked sample DocXent Property Report so a user can see the format before ordering. No API key needed.
