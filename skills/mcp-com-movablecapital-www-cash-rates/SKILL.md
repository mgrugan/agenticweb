# Movable Capital: verified cash rates

Verified U.S. cash rates (sweeps, savings, money funds, CDs, T-bills), dated, with after-tax math.

Hosted MCP server `https://www.movablecapital.com/api/mcp`, listed in the official MCP registry as `com.movablecapital.www/cash-rates`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Highest verified cash rates** (`tools.cash_rates_get_cash_rates.get`): The highest verified U.S. cash rates right now, by kind: high-yield savings, money market funds, CDs, Treasury bills, or default brokerage sweeps. Each rate was read from the provider's own page on the date returned. Use for questions like "highest savings rate", "top money market fund yield", "where to keep cash".
- **Compare cash options after tax** (`tools.cash_rates_compare_after_tax.get`): For a cash balance and the person's tax rates, estimate what each kind of cash option keeps per year after federal and state income tax (Treasury interest is state-tax-free; money funds pass through their government share), and how much more than where the cash sits now. Returns the option of each kind that keeps the most.
- **Treasury yields today** (`tools.cash_rates_get_treasury_yields.get`): The latest U.S. Treasury daily par yield curve (1 month to 10 years), with its date. Treasury bill interest is exempt from state income tax.
- **Check an advertised savings rate or bank bonus** (`tools.cash_rates_check_offer.get`): What an advertised savings rate or bank bonus pays after its conditions and tax, beside a plain account with no conditions on the same money: the result in the words "Pays more", "Pays less" or "About the same", the dollars kept a year, every condition (balance cap, minimum balance, direct deposit, promo months, states excluded, end date), the provider's page and the date its terms were read. With no offer named, lists the offers on file. Use for "what's the catch with this 5% rate", "what does this bank bonus really pay".
