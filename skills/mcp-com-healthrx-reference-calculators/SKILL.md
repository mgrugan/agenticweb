# com.healthrx/reference-calculators

Public BMI, GLP-1 dosing, peptide reconstitution, and TRT reference calculators from HealthRX.com.

Hosted MCP server `https://healthrx.com/api/mcp`, listed in the official MCP registry as `com.healthrx/reference-calculators`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search HealthRX.com** (`tools.reference_calculator_search_healthrx.search`): Search HealthRX.com clinically reviewed articles, product pages, guides, and lab references. Returns canonical URLs and agent-readable Markdown links.
- **Get HealthRX.com Product Catalog** (`tools.reference_calculator_get_healthrx_products_catalo.get`): Read the verified HealthRX.com product catalog (SKILL.md) with live product names, plan prices, compounding disclosures, product page URLs, and how a patient gets started.
- **List HealthRX.com Tools** (`tools.reference_calculator_list_healthrx_tools.get`): List HealthRX.com public calculators, Agent Skills discovery endpoints, and the authenticated GLP-1 Meal & Fitness Planner connector URL.
