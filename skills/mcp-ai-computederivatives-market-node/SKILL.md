# Compute Derivatives Market Structure & Quant MCP

CFTC compute derivatives specs, Dec 2026 GPU indices, hedge/DSCR & Crunch Spread quant tools.

Hosted MCP server `https://computederivatives.ai/mcp`, listed in the official MCP registry as `ai.computederivatives/market-node`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get Compute Derivatives Market Overview** (`tools.market_node_get_compute_derivatives_over.get`): Returns the official U.S. CFTC regulatory designation (Docket CFTC-2026-1850), headline Q4 2026 metrics ($232B GPU-backed debt, Jan 8 2027 CME deadline, 8x provider spread, $1.65T AI lab commitments), regulatory timeline, and namespace governance.
- **Query Exchanges, Contract Specs & Dec 2026 Benchmarks** (`tools.market_node_query_venues_and_benchmarks.search`): Filters live and pending compute derivatives venues (CME GPU1/GPU2, ICE HPR/BKL/COIL, Compute Desk EU PM MTF, Architect AX, Canton OTC, Mercatus, Liquid Compute/PMEX, Kalshi/Polymarket) and returns timestamped Dec 2026 reference prices.
- **Compare Four Settlement Paradigms & Six-Point Audit** (`tools.market_node_compare_settlement_paradigms.get`): Returns the four competing compute derivatives settlement paradigms (Exchange Chip-Hour Futures, Energy-Normalized COIL, Permissioned Canton OTC Swaps, Physical Delivery/Auctions) alongside the six-point CFTC/tax/microstructure readiness audit.
- **Calculate GPU Compute Hedge, Variation Margin & Lender DSCR** (`tools.market_node_calculate_compute_hedge.get`): Deterministic quantitative simulator modeling CME (730 GPU-hr) or ICE (730.5 GPU-hr) futures hedges for either a Compute Buyer/AI Lab (mode='buyer') or a Neocloud/GPU-Backed Debt Lender protecting DSCR (mode='lender'), including residual provider basis risk.
- **Calculate Inference Crunch Spread (GPU Rental vs. Token Margin)** (`tools.market_node_calculate_crunch_spread.get`): Evaluates the accounting identity P_token = (P_compute / (epsilon * utilization)) * (1 + m) from arXiv:2611.20242 to compute inference gross margin, Crunch Spread ($/M tokens), breakeven GPU rental rate, and required serving throughput.
- **Get Compute Derivatives Namespace Scarcity Matrix** (`tools.market_node_get_namespace_scarcity.get`): Returns the objective allocation matrix and bilateral transfer governance for the unspaced exact-match computederivatives.ai namespace plus the executive memo URL.
