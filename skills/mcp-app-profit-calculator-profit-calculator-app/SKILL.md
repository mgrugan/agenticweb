# Profit Calculator

What a seller keeps after eBay, Etsy, Depop, Poshmark and other fees, and the price for a profit.

Hosted MCP server `https://profit-calculator.app/api/mcp`, listed in the official MCP registry as `app.profit-calculator/profit-calculator-app`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Work out the profit of a sale** (`shopping.profit_calculator_ap_calculate_profit.get`): Works out what a seller keeps from one sale after platform fees, the shipping label and the item's cost. Returns each fee with its rule, the profit, the margin and the markup. Covers eBay, Etsy, Depop, Whatnot, Poshmark, Mercari, Grailed, PayPal, Stripe and Square. A sale on any other platform, such as TikTok Shop, Amazon or Vinted, opens with fields for that platform's percentage and fixed fee.
- **Find the price for a profit or margin** (`shopping.profit_calculator_ap_find_price.search`): Finds the lowest selling price that reaches a wanted profit, margin or markup after platform fees and shipping. A profit of 0 gives the break-even price. Returns the receipt at that price and the prices for nearby goals. Any other platform, such as TikTok Shop or Amazon, opens with fields for its fee.
- **Show a platform's seller fees** (`shopping.profit_calculator_ap_show_platform_fees.get`): Shows what one platform charges sellers: each fee with its rule, the rates by category, country, plan or payment type, what it takes at seven prices, and the day the rules were read on the platform's own page.
- **Find covered platforms** (`shopping.profit_calculator_ap_find_platforms.search`): Lists the 11 selling platforms and payment services whose fees are covered, with what each charges and the seller countries covered. Finds one by name or kind and tells when a platform is not covered.
