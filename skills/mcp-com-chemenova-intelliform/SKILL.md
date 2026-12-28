# IntelliForm by ChemeNova

Green formulation: exact Pareto optimizer, 22 templates, supplier pricing, scale-up twin, ISO 14067.

Hosted MCP server `https://intelliform-mcp.chemenova.workers.dev/mcp`, listed in the official MCP registry as `com.chemenova/intelliform`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List verticals** (`tools.intelliform_list_verticals.get`): List the industry verticals ChemeNova's IntelliForm formulates for.
- **Find Pareto-optimal formulations** (`tools.intelliform_find_pareto_formulations.search`): Find Pareto-optimal green formulations with ChemeNova's IntelliForm, trading off cost (USD/kg), bio-based content (%) and performance score (0-100) over IntelliForm's curated ingredient database. solver='auto' computes the exact frontier with a HiGHS MILP (augmented epsilon-constraint; deterministic) for functional systems and raw blends, and uses NSGA-III for product templates. With target_function set (e.g. emulsifier, surfactant, thickener), every ingredient in each blend performs that function, giving a functional system. With product_template set (e.g. rinse_off_conditioner), every blend 
- **List product templates** (`tools.intelliform_list_product_templates.get`): List IntelliForm's finished-product templates (ChemeNova), e.g. ow_cream, sulfate_free_shampoo, hd_degreaser, latex_paint_interior, oral_syrup: each with its vertical, process, target pH and phase ranges. Pass a product_type to find_pareto_formulations as product_template.
