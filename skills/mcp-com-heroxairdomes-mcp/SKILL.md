# HeroX AirDomes Product

Air dome facts, planning packages, consultation booking, and ROI, OPEX and financing calculators.

Hosted MCP server `https://www.heroxairdomes.com/api/mcp`, listed in the official MCP registry as `com.heroxairdomes/mcp`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Company overview** (`shopping.mcp_get_company_overview.get`): Summary of HeroX AirDomes: applications, typical project budgets, sizes, lead times, options, warranty and financing. Use before answering any pricing or capability question.
- **List planning packages** (`shopping.mcp_list_planning_packages.get`): List the fixed-price planning packages (concept sketch, renders, custom virtual tour, technician site visit) with IDs and USD prices.
- **Start a planning package purchase** (`shopping.mcp_start_planning_package_purch.get`): Get the checkout link for a planning package so the user can pay securely on heroxairdomes.com. Does not charge anything; the user completes payment themselves.
- **List site pages** (`shopping.mcp_list_site_pages.get`): List the main pages of heroxairdomes.com with absolute URLs and what each page is for.
