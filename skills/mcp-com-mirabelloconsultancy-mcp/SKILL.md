# Mirabello Immigration Intelligence

Citizenship, residency & tax-residency data for 190+ countries, with origin-aware route planning

Hosted MCP server `https://mcp.mirabelloconsultancy.com/mcp`, listed in the official MCP registry as `com.mirabelloconsultancy/mcp`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List Programmes** (`data.mcp_list_programmes.get`): List Mirabello-advised citizenship- (CBI) and residency-by-investment (RBI/golden visa) programmes, optionally filtered by type, budget (USD, compared at indicative FX), region, or max processing time. All 98 programmes is a large response — pass limit when you only need a sample. Budget filters exclude programmes with no fixed threshold, which are still listed unfiltered.
- **Get Programme** (`data.mcp_get_programme.get`): Full detail for one programme by id (e.g. "dominica-cbi","greece-gv"): routes, fees, processing, mobility, tax, path to citizenship, its Mirabello Index composite score + rank (mirabello_index), and the Mirabello programme page.
- **Compare Programmes** (`data.mcp_compare_programmes.get`): Compare programmes side by side. Pass a + b (two programme ids) for the canonical versioned comparison artefact from the Mirabello Investment Migration Index: rank, composite, the dimension scores, per-dimension deltas, per-metric leads (a|b|tie) and the human compare page URL where one exists. Or pass ids (2-4) for the classic multi-column comparison of cost, processing, mobility, family inclusion, tax, path to citizenship. Use this, not several single-programme lookups, whenever the user wants two or more programmes compared; ids or names ("Portugal golden visa") both work.
- **Get Processing Times** (`data.mcp_get_processing_times.get`): Processing-time estimate for one programme (by id) or all programmes: the typical government processing range, the basis of the estimate and its source. Use when the user asks how long an application takes. Figures are indicative and vary with the case and the workload of the authority.
- **Estimate Total Cost** (`data.mcp_estimate_total_cost.get`): Estimate the total cost of a programme for a given family: investment + government & due-diligence fees + family add-ons. Indicative; excludes professional/property/legal fees.
- **Recommend Programmes** (`data.mcp_recommend_programmes.get`): Recommend a ranked shortlist of programmes for a client profile (budget, family size, mobility priority, timeline, tax goal) with reasoning, including the fastest or best second passport by investment for a budget. Respects closed/paused programmes.
