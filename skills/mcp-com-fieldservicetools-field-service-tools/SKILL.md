# Field Service Tools

Compare US field service software costs, filter by QuickBooks, and estimate billable hourly rates.

Hosted MCP server `https://fieldservicetools.com/mcp/`, listed in the official MCP registry as `com.fieldservicetools/field-service-tools`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find field service software** (`tools.field_service_tools_find_software.search`): Filter the US Software Finder catalog by trade, crew, QuickBooks, and contract. Includes general-purpose matches. Confirm plan-specific sync with the vendor.
- **Compare monthly costs** (`tools.field_service_tools_compare_pricing.get`): Look up US software estimates by exact benchmark team size. Omit platforms for all products, or use slugs from find_software. These are estimates, not quotes.
- **Calculate an hourly rate** (`tools.field_service_tools_billable_rate.get`): Estimate break-even and target hourly rates per technician in USD using 2,080 paid hours per year. Use business estimates only.
