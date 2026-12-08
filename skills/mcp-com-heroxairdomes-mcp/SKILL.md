# HeroX AirDomes Product

Air dome facts, planning packages, consultation booking, and ROI, OPEX and financing calculators.

Hosted MCP server `https://www.heroxairdomes.com/api/mcp`, listed in the official MCP registry as `com.heroxairdomes/mcp`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Company overview** (`shopping.mcp_get_company_overview.get`): Summary of HeroX AirDomes: applications, typical project budgets, sizes, lead times, options, warranty and financing. Use before answering any pricing or capability question.
- **List planning packages** (`shopping.mcp_list_planning_packages.get`): List the fixed-price planning packages (concept sketch, renders, custom virtual tour, technician site visit) with IDs and USD prices.
- **Start a planning package purchase** (`shopping.mcp_start_planning_package_purch.get`): Get the checkout link for a planning package so the user can pay securely on heroxairdomes.com. Does not charge anything; the user completes payment themselves.
- **List site pages** (`shopping.mcp_list_site_pages.get`): List the main pages of heroxairdomes.com with absolute URLs and what each page is for.
- **Price a dome** (`shopping.mcp_estimate_dome_price.get`): Price a HeroX project. Air-supported domes are priced line by line by the HeroX pricing engine (membrane, inflation/heating unit sized for the climate, doors, lighting, anchoring, transport, engineering, fast-track discount) and return a firm total plus optional extras; frame halls return a range from comparable projects. Also shows the owner's site-works budget. Before calling, ask the user for sport, number of courts (or size), location (country/state, to pick region and climate) and year-round vs seasonal use.
- **Build a dome business plan** (`shopping.mcp_build_business_plan.get`): Facility business plan: capex (HeroX price from the pricing engine for air domes, site works, fit-out, contingency), court revenue model, operating costs (energy for inflation/heating/lighting, staff, maintenance, insurance), optional HeroX financing, EBITDA, payback and a 10-year cash flow, with every assumption listed. Write it up for the user as a clear plan with a table, and invite them to replace defaults with local numbers (court rates, energy prices, staff). Planning model, not financial advice.
