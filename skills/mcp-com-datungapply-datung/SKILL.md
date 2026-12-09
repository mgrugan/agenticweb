# Datung business financing

Business financing products, documents and payment estimates from Datung (SEC CA 3506), Philippines.

Hosted MCP server `https://datungapply.com/mcp`, listed in the official MCP registry as `com.datungapply/datung`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Datung financing products** (`tools.datung_list_products.get`): Lists the business financing products of Datung (Dark Knight Lending, Inc., SEC CA No. 3506), a lending company in the Philippines, with the loan range and terms and a link to each product page.
- **Documents to apply** (`tools.datung_get_requirements.get`): Lists what a business needs to apply to Datung, and what may be asked for a given product during review.
- **Check fit with Datung** (`tools.datung_check_fit.get`): Compares a business's city, type and monthly sales with the areas Datung's team visits and the businesses Datung is built for. It is not a credit decision and never says whether a loan will be approved.
- **Estimate a monthly payment** (`tools.datung_estimate_payment.get`): Estimates a monthly payment with the same figures as the calculator on datungapply.com: amount, term and an interest rate a month within Datung's published range. An estimate only.
- **Where to apply** (`tools.datung_start_application.get`): Gives the Datung page for a product, where the business owner can read more and apply online.
- **Verify Datung's license** (`tools.datung_verify_license.get`): Gives Datung's SEC registration and Certificate of Authority, how to check them with the SEC, and how to avoid loan scams.
