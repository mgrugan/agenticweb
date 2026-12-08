# QuantCalc Retirement Engine

Retirement Monte Carlo, tax-aware withdrawals, 2026 tax calculators, RMD, IRMAA, every-state tax.

Hosted MCP server `https://mcp.quantcalc.app`, listed in the official MCP registry as `app.quantcalc/retirement-engine`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Compare published return assumptions** (`tools.retirement_engine_compare_return_assumptions.get`): Runs the same plan against several published capital market assumption sets and returns the success rate and median outcome under each, showing how far the answer moves with the return forecast used. Every input is optional: omitted plan inputs use an illustrative plan, which the reply states in its first line.
- **List available return assumption sets** (`tools.retirement_engine_list_return_assumption_sourc.get`): Returns the published capital market assumption sets the engine carries, with each set's id, name, date and description.
- **What the engine models, and what it does not** (`tools.retirement_engine_explain_methodology.get`): Returns what the QuantCalc engine models and what it deliberately leaves out, including the tax provisions that are out of scope, and links to the published methodology.
