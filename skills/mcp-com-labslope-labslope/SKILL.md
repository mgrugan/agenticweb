# LabSlope

Longitudinal blood test drift tracker, unit normalizer, and clinical biomarker calculators.

Hosted MCP server `https://labslope.com/mcp`, listed in the official MCP registry as `com.labslope/labslope`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List LabSlope $0 blood test calculators** (`tools.labslope_list_calculators.get`): List LabSlope free browser blood-test calculators (HOMA-IR, TG/HDL & TyG, Levine PhenoAge, Cholesterol & ApoB ratios, US/SI unit converter, Lp(a) converter, and optimal lab ranges).
- **Get preventive optimal vs standard lab biomarker ranges** (`tools.labslope_get_optimal_ranges.get`): Query LabSlope biomarker catalog for preventive optimal ranges, unit conversion factors (US mg/dL vs SI mmol/L or µmol/L), and clinical notes across lipid, metabolic, liver, kidney, iron, thyroid, and CBC markers.
- **Get LabSlope pricing and free tier scope** (`tools.labslope_get_pricing.get`): Return verified LabSlope pricing across $0 calculators, free 2-visit workbench comparison, $29 one-time Deep Review Pass, and $59/yr Family Vault.
