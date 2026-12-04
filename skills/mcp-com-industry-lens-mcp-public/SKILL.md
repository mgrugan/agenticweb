# IndustryLens

B2B SaaS competitor pricing changes, strategic moves, market landscapes, reports and comparisons.

Hosted MCP server `https://api.industry-lens.com/mcp/public`, listed in the official MCP registry as `com.industry-lens/mcp-public`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List IndustryLens intelligence reports** (`tools.mcp_public_list_reports.get`): Use when the user wants to browse or discover published competitive-intelligence reports (e.g. by topic, role, or industry) rather than fetch one specific report by slug. Filter by industry or target_role; results are ordered newest-first. This returns summaries only: to read or quote a report, call get_report with the item's slug — don't answer from the list. URLs follow https://industry-lens.com/reports/<slug>.
- **List IndustryLens head-to-head comparisons** (`tools.mcp_public_list_comparisons.get`): Use when the user wants to browse published competitor-vs-competitor breakdowns, or find one involving a specific competitor, rather than fetch one specific comparison by slug. Optionally filter by a competitor name (matches either side). This returns summaries only: to read or quote a comparison, call get_comparison with the item's slug — don't answer from the list. URLs follow https://industry-lens.com/compare/<slug>.
- **Get recent competitor pricing changes** (`tools.mcp_public_get_pricing_changes.get`): Use when the user asks about a competitor's pricing/packaging changes, or wants a recent pricing-change feed. Returns structured pricing/packaging changes IndustryLens has detected — each with a change_type, severity, materiality score, a plain-language summary, and the real detection date. Pass a `competitor` (name or domain) to scope to one company, or omit it for a recent pricing feed. Pass `competitors` (up to 10 names/domains) instead to get a feed per company in one call, each in input order. The feed spans the markets IndustryLens publicly tracks. No other public source exposes structur
