# DosePrices Verified Medication Price & Legitimacy Ledger

Read-only UK & US GLP-1 all-in medication prices, cost-per-mg, and GPhC/NPI clinic verification.

Hosted MCP server `https://doseprices.com/mcp`, listed in the official MCP registry as `com.doseprices/doseprices-mcp`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find Verified Medication Dose Prices (UK & US)** (`shopping.doseprices_mcp_find_dose_prices.search`): Returns verified UK and US medication prices sorted strictly by ongoing refill all-in cost (zero commercial bias), with Month-1 vs Month-2+ refill prices, licensed cost-per-mg, upfront lock-in warnings, regulator IDs, freshness status (0–14d fresh, 15–30d due, >30d stale), and source URLs.
- **Compare 6-Pack Stay-At-One-Clinic vs Switch-Per-Pack Costs** (`shopping.doseprices_mcp_calculate_escalation_cost.get`): Computes a 6-pack pharmacy cost comparison between staying at a single clinic versus switching each pack to the cheapest verified non-lock-in provider. Framed strictly as pharmacy price comparison, never clinical dosing advice.
- **List CC BY 4.0 Flagship Datasets & Open Studies** (`shopping.doseprices_mcp_list_open_studies.get`): Returns metadata, key findings hooks, and CC BY 4.0 /data/*.json and /data/*.csv download URLs for all 10 DosePrices flagship ledgers, calculators, and empirical studies.
- **Get Live Dated Market Executive Summary** (`shopping.doseprices_mcp_get_market_summary.get`): Returns live dated executive pricing stats for a market and drug (verified provider count, cheapest Month-1, cheapest ongoing refill, median refill, max teaser jump %, per-dose summaries, and canonical DosePrices URL) for AI overview synthesis.
