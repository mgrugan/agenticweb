# Before the Lot

Car-buying math and state rules: out-the-door prices, quote checks, leases and trade-ins

Hosted MCP server `https://beforethelot.com/mcp`, listed in the official MCP registry as `com.beforethelot/before-the-lot`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **What can I afford** (`tools.before_the_lot_what_can_i_afford.get`): Works out a car budget from the monthly payment someone is comfortable with: the most that can be financed, the highest out-the-door price after the trade-in tax credit, that ceiling as dealers quote it (before the credit), and the vehicle price it leaves after the state's tax and typical fees. With a fair price from research, it also gives an opening offer and a walk line. Use it before shopping, when the starting point is a payment rather than a price. Numbers only; nothing is stored.
- **Out-the-door estimate** (`tools.before_the_lot_out_the_door.get`): Itemizes the out-the-door price of a car from its selling price: rebates, doc fee, add-ons, sales tax with the state's rules and, given a city or county, its local rate (7,000+ places in 23 states), and title and registration. Optionally adds a trade-in (and the tax it saves where the state credits it), a down payment and a loan payment, and compares the doc fee with the state's cap and the total with a walk line. Use it for the total cost of a price; for a dealer's quote, use check_quote. Returns each line, the total and a planner link.
- **Loan payment** (`tools.before_the_lot_loan_payment.get`): The monthly payment, total interest and total paid on a car loan from the amount financed, APR and term, with what a term over 60 months adds in interest compared with 60. Use it for a loan on its own; out_the_door works the payment from a car price, and refinance_check compares a new loan with an existing one.
