# EcoCheck

Vietnam GHG inventory obligation checker, 2026 regulations, CBAM and ESG articles (read-only).

Hosted MCP server `https://ecocheck.ai/mcp`, listed in the official MCP registry as `ai.ecocheck/ecocheck`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Check GHG inventory obligation (Vietnam)** (`tools.ecocheck_check_ghg_inventory_obligati.get`): Check whether a Vietnamese facility must do a mandatory greenhouse-gas (GHG) inventory under Decree 06/2022 (amended by 119/2025) and the 2026 list (Decision 42/2026/QĐ-TTg). Thresholds: 3,000 tCO2e, 1,000 TOE or 65,000 t of waste per year.
- **Vietnam GHG, carbon market and CBAM rules (2026)** (`tools.ecocheck_get_ghg_regulations.get`): Key verified facts for Vietnam GHG compliance in 2026: Decision 42/2026 facility list (2,441 facilities), reporting deadline 31/3/2027, pilot ETS allowances (Decision 263) and surrender rules (borrowing ≤15%, offsets ≤30%), domestic carbon exchange (Decree 29/2026), EU CBAM 2027 dates. Each item links to an EcoCheck explainer.
- **Default emission factors (IPCC 2006, GWP, Viet Nam grid)** (`tools.ecocheck_ghg_emission_factors.get`): Built-in default factors used by calculate_ghg_inventory: fuels (NCV, CO2/CH4/N2O, density), refrigerant GWPs (AR5 / AR6), GWP sets, official Viet Nam grid emission factors by year (2024 = 0.6187 tCO2/MWh, CV 11232/BNNMT-BĐKH 30/09/2026). Cite them in the report.
- **ISO 14064-1 guide** (`tools.ecocheck_iso14064_guide.get`): Practical guidance for an ISO 14064-1 organization inventory (paraphrased, not the standard text): categories and boundaries with the Scope 1/2/3 cross-walk, significance of indirect emissions, quantification, base year and recalculation, uncertainty, report content and review checklist, ISO 14064-3 verification evidence, Vietnam Decree 06 / Decision 42/2026 obligations.
- **Search EcoCheck content** (`tools.ecocheck_search_ecocheck.search`): Search EcoCheck services, regulations and Vietnamese articles on GHG inventory, Scope 1/2/3, CBAM, carbon credits and ESG. Returns ranked matches with URLs.
- **EcoCheck plans and prices** (`tools.ecocheck_get_pricing.get`): EcoCheck software plans (Basic free, Pro 4,950,000 VND/month, Pro+ 10,950,000 VND/month, Advanced custom) and where to find inventory-service cost ranges.
