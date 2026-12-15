# Knowledge Fuel: company data value estimator

Estimate what a company's own records could license for to AI developers. Illustrative ranges.

Hosted MCP server `https://knowledgefuelai.com/mcp`, listed in the official MCP registry as `com.knowledgefuelai/estimator`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List the kinds of company records AI developers license** (`data.estimator_list_company_data_types.get`): Lists the kinds of internal company records AI developers ask to license for training (for example support tickets, call recordings, documents, code), why each is wanted, examples of where it lives, and the unit used to count it. Use it to answer what company data AI developers buy, or to pick data_types for estimate_company_data_value.
- **What a company in an industry typically holds that AI developers want** (`data.estimator_get_industry_data_guide.get`): For one industry, returns the kinds of companies that fit, the records they typically hold that AI developers want and why, the compliance points checked before any data moves, and one illustrative example range. Use it when someone asks whether a company in a given industry has data worth licensing.
