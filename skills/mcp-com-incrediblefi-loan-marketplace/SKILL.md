# IncredibleFi — Personal Loan Marketplace

IncredibleFi connects you with loan options and is not a lender.

Hosted MCP server `https://www.incrediblefi.com/mcp`, listed in the official MCP registry as `com.incrediblefi/loan-marketplace`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **get_loan_application_fields** (`shopping.loan_marketplace_get_loan_application_fields.get`): Get the loan application form fields, their types, allowed values, and validation rules.
- **lookup_lender** (`shopping.loan_marketplace_lookup_lender.search`): Look up published facts for a lender in the IncredibleFi lender directory by name or URL slug (EN/ES bilingual). Read-only informational lookup; IncredibleFi is not a lender. / Consulta datos publicados de un prestamista por nombre o slug.
- **estimate_loan_payment** (`shopping.loan_marketplace_estimate_loan_payment.get`): Estimate monthly payment, net cash received after origination fee, total interest, and total borrowing cost for a fixed-rate amortizing loan (EN/ES). Read-only illustrative calculator. / Calcula el pago mensual estimado y costo total de un préstamo.
- **get_borrowing_demand** (`shopping.loan_marketplace_get_borrowing_demand.get`): Look up published IncredibleFi Borrowing Demand Index aggregate metrics, stated borrowing reasons, and canonical page and CSV URLs nationally or for one US state. Read-only, zero-PII aggregate research data.
- **get_county_economy** (`shopping.loan_marketplace_get_county_economy.get`): Look up published County Atlas and American Wallet household economic metrics and canonical page and CSV URLs for a US county, a state’s counties, or list available published counties when omitted. Read-only, zero-PII official statistics.
- **check_lender_licensing** (`shopping.loan_marketplace_check_lender_licensing.get`): Look up FDIC or NCUA snapshots, entities behind a brand, state coverage, rate caps and steps to check a license with the regulator. / Consulta registros públicos, entidades asociadas, cobertura, límites de tasas y pasos para comprobar una licencia estatal.
