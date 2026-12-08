# AuraCalcs

Read-only 2026 paycheck estimates for CA, NY, IL, TX, FL, plus hourly-to-salary. Not tax advice.

Hosted MCP server `https://mcp.auracalcs.com/mcp`, listed in the official MCP registry as `com.auracalcs/calculators`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Estimate a 2026 paycheck** (`tools.calculators_calculate_paycheck.get`): Estimate 2026 take-home pay for one paycheck in California, New York, Illinois, Texas, Florida, Nevada, Tennessee, Wyoming, South Dakota, Alaska, New Hampshire, or Washington. Federal income tax, Social Security, Medicare, and that state's withholding use the same figures as auracalcs.com. Returns the paycheck lines, a link to the matching page, the publications and the date they were checked, and a disclaimer. Estimate only.
- **Estimate 2026 1099 and self-employment tax** (`tools.calculators_calculate_1099_tax.get`): Estimate 2026 tax on 1099 / self-employment income: self-employment tax (Social Security and Medicare, with its full breakdown), federal income tax, optional flat state tax, the percent of each payment to set aside, and the quarterly payment. Same math as the auracalcs.com 1099 tax and self-employment tax calculators. Returns a link to the page, sources, the date checked, and a disclaimer. Estimate only.
- **Plan 2026 quarterly estimated tax** (`tools.calculators_calculate_quarterly_estimate.get`): Work out 2026 federal quarterly estimated tax payments with the IRS safe harbor rules (90% of this year's tax or 100%/110% of last year's), minus withholding, with the four due dates. Same math as the auracalcs.com quarterly estimated tax calculator. Estimate only.
- **Compare a 1099 contract with a W-2 salary** (`tools.calculators_compare_1099_vs_w2.get`): Compare a 1099 hourly contract with a W-2 salary offer, counting the extra self-employment tax, 401(k) match, health insurance and business expenses. Returns which pays more, by how much, and the break-even 1099 hourly rate. Same math as the auracalcs.com 1099 vs W-2 calculator. Estimate only.
