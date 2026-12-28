# MoneyOwed

Tax refunds and benefits: Ukraine, Poland, Hungary, Romania, Greece, Bulgaria, Czechia, Türkiye.

Hosted MCP server `https://moneyowed.app/mcp`, listed in the official MCP registry as `app.moneyowed/moneyowed`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Tax discount: is there a right to it** (`tools.moneyowed_mo_eligibility.get`): Checks whether an individual can claim the Ukrainian personal income tax discount (Art. 166 Tax Code) for a year: tax resident of Ukraine who received a salary from an employer. Returns the status (eligible, not_eligible, check_residency), reasons with legal basis, and alternatives. No personal data.
- **Tax discount: expenses that count** (`tools.moneyowed_mo_categories.get`): Lists the expense categories for the Ukrainian tax discount (п. 166.3 Tax Code) with ids, limits in words and amounts per year, who can claim them, required documents, caveats, whether the category is in force, and the general caps. Start here before mo_calc.
- **Deadline: tax discount, overpayment refund, tax ruling** (`tools.moneyowed_mo_deadline.get`): kind=tax_discount (default): the last day to file the declaration for the discount for a year (31 December of the next year) and days left. kind=overpayment: the last day to apply for a refund of an overpaid tax (1095 days, п. 102.5 Tax Code) from the day it arose. kind=ipk: the day by which the tax authority must answer a request for an individual tax ruling (25 days after receipt, up to 40 if extended).
- **Tax discount: how to file** (`tools.moneyowed_mo_filing_steps.get`): Steps to file the declaration with the discount in the Electronic cabinet of the taxpayer, the deadline, and the documents for the given categories.
- **What the state may owe me** (`tools.moneyowed_mo_wallet.get`): Without arguments returns the list of situations (ids with descriptions) to ask the user about. With situation: [ids] returns what the state may owe the person in Ukraine — refunds, compensations and payments — with the legal basis, caveats, deadlines, next steps (including CourtCases for refusals and DoubleTaxation for work abroad) and links.
- **What the state owes: plan to get it** (`tools.moneyowed_mo_plan.get`): For one claim (an id from mo_wallet) returns where to apply, the channels with links, the steps, the documents, the legal basis, the application template if there is one, what to do if refused, and open_link to the claim page on moneyowed.app.
