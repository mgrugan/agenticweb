# Declara5472

Form 5472 + pro forma 1120 for foreign-owned single-member US LLCs: years due, price, order link.

Hosted MCP server `https://declara5472.com/mcp`, listed in the official MCP registry as `com.declara5472/declara5472`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Check which Form 5472 years a foreign-owned LLC must file** (`shopping.declara5472_check_form_5472_filing.get`): Use this when the owner of a US LLC who lives outside the US asks whether they must file Form 5472 and the pro forma 1120, which tax years are due or late, or what catching up costs. Returns whether this filing applies (with the reason, from the IRS instructions), the all-in price for the years not yet filed, every tax year from formation (or 2017) to 2026 with its due date, extended due date and late flag, the IRS penalty as the IRS states it, the date the rules were checked and a prefilled order link. Do not use for US citizens or residents, multi-member LLCs or corporations (it says so and 
