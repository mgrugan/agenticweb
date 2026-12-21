# CompliantPanel US FDA 21 CFR & Amazon TIC Compliance

US FDA 21 CFR 101.9/101.36 rounding, USDA SR28 lookup, Prop 65, and Amazon TIC label checks.

Hosted MCP server `https://www.compliantpanel.com/mcp`, listed in the official MCP registry as `com.compliantpanel/mcp`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search USDA SR28 Food Database** (`search.mcp_search_usda_sr28_foods.search`): Search CompliantPanel's 8,789-food USDA FoodData Central SR28 FTS database by ingredient name. Returns matching foods with per-100g nutrients (calories, fats, cholesterol, sodium, carbs, fiber, sugars, protein, vitamin D, calcium, iron, potassium) and Studio link.
- **Calculate FDA 21 CFR 101.9(c) Nutrition Rounding & %DV** (`search.mcp_calculate_fda_nutrition_roun.get`): Deterministic US FDA 21 CFR 101.9(c) nutrition rounding and 2020/2026 % Daily Value (%DV) math from raw per-serving nutrient values. Returns rounded label declarations, %DV percentages, CFR citations, and Studio URL for 0 0 0 1 k 100% K CMYK Vector PDF & SVG export.
- **Audit FDA 21 CFR & Amazon 2026 TIC Label Compliance** (`search.mcp_audit_fda_label_compliance.get`): Deterministic US FDA 21 CFR 101.13 / 101.22 / 101.36 / 101.93 DSHEA, FASTER Act Top-9 Allergen (including Sesame), FD&C Red No. 3 (CA Jan 1 / FDA Jan 15, 2027), and Amazon 2026-2027 Supplement TIC risk scan for product copy and ingredient statements.
