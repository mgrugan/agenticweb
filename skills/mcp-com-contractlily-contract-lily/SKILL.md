# Contract Lily

UK tenancy and employment rule checks: deposits, notice, rent increases, holiday and minimum wage.

Hosted MCP server `https://api.contractlily.com/mcp`, listed in the official MCP registry as `com.contractlily/contract-lily`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Deposit cap check** (`tools.contract_lily_check_deposit_cap.get`): Work out the most a landlord or agent can ask for as a tenancy deposit and a holding deposit, from the rent, in any UK nation, and optionally check a deposit the user was asked for. England limits both; Wales limits the holding deposit; Scotland and Northern Ireland limit the tenancy deposit.
- **Holiday entitlement check** (`tools.contract_lily_check_holiday_entitlement.get`): Work out the statutory minimum paid holiday a year, in days, for a worker who works a set number of days a week, in any UK nation: 5.6 weeks, at most 28 days, which may include bank holidays.
- **Get the tenancy agreement review link** (`tools.contract_lily_get_tenancy_agreement_review.get`): Get the link to a full Contract Lily review of a UK tenancy agreement, and what it covers: whether reviews are open, the nations, what the report includes, the files it accepts and the price. Use it when the user wants their whole agreement checked; it doesn't upload anything.
- **Get the employment contract review link** (`tools.contract_lily_get_employment_contract_revi.get`): Get the link to a full Contract Lily review of a UK employment contract, offer letter or written statement, and what it covers: whether employment reviews are open, the nations, what the report includes, the files it accepts and the price. Use it when the user wants their whole contract checked; it doesn't upload anything.
