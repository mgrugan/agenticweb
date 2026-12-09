# Ghana Pay and Tax

Take-home pay, income tax and social security for a salary in Ghana, and VAT with its levies.

Hosted MCP server `https://kwekuanansi.ai/mcp/ghana-pay-tax`, listed in the official MCP registry as `ai.kwekuanansi/ghana-pay-tax`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Take-home pay from a monthly salary in Ghana** (`tools.ghana_pay_tax_pay_take_home.get`): Use this when someone gives a monthly salary in Ghana cedis and asks what they take home, how much income tax (PAYE) or social security (SSNIT) comes off it, or what an employee costs an employer. It works the tax out band by band; do not estimate it first. Do not use it for a business's tax, for a year-end return with reliefs, for overtime or bonus alone, or for pay in another country.
- **Salary needed for a take-home amount in Ghana** (`tools.ghana_pay_tax_pay_salary_for_take_home.get`): Use this when someone names the monthly amount they want to take home in Ghana cedis and asks what basic salary gives it (for example "what salary do I ask for to take home 5,000 cedis"). Do not use it when the salary is already known: use pay.take_home. Do not use it for contractor fees or business income.
- **VAT and levies on an amount in Ghana** (`tools.ghana_pay_tax_vat_work_out.get`): Use this when someone asks to add VAT to an amount in Ghana cedis, or to find the VAT and levies inside a total that already includes them. It applies the standard rate with the NHIL and GETFund levies, all on the same amount. Do not use it for supplies that are exempt or zero-rated, for import duty, for withholding tax, or for a business that is not registered for VAT.
- **Ghana income tax bands and contribution rates** (`tools.ghana_pay_tax_pay_rates.get`): Use this when someone asks what the income tax bands, social security rates or VAT rates are in Ghana, without an amount to work out. Do not use it to work out a figure: use pay.take_home or vat.work_out, which do the arithmetic.
