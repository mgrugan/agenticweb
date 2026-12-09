# Fliprofit reseller fee calculator

Exact US seller fees, payout and profit for eBay, Poshmark, Mercari, Etsy, Amazon and 7 more.

Hosted MCP server `https://mcp.fliprofit.com/mcp`, listed in the official MCP registry as `com.fliprofit/fee-calculator`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Calculate reseller fees for one platform** (`tools.fee_calculator_calculate_fees.get`): Exact US marketplace fees, payout and profit for one sale on one platform (eBay, Poshmark, Mercari, Whatnot, Depop, Etsy, Facebook Marketplace, Amazon, Grailed, Reverb, TCGplayer, TikTok Shop, Vinted). Same numbers as the Fliprofit calculators. Returns a fee breakdown, payout, profit, margin, ROI, the official fee source and a link to the matching fliprofit.com calculator.
- **Compare all platforms for one sale** (`tools.fee_calculator_compare_platforms.get`): Ranks all 13 supported US resale platforms by profit for the same sale (each platform's default options). Returns fees, payout, profit and margin per platform, with a link to each fliprofit.com calculator and the side-by-side compare tool.
- **Dated marketplace fee changes** (`tools.fee_calculator_get_fee_changes.get`): Machine-readable log of real, dated US marketplace fee changes (rate changes, new fees, caps, promotions, ending discounts), each with the platform's own source URL and the date Fliprofit last verified it. Filter by platform, by effective date, or to upcoming changes only.
