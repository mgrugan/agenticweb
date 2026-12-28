# Credit Season — South African Loan Comparison

Check South African loan terms and distinguish direct lenders from matching services.

Hosted MCP server `https://creditseason.com/mcp`, listed in the official MCP registry as `com.creditseason/mcp-server`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List providers and product IDs** (`tools.mcp_server_list_providers.get`): Browse the South African loan providers in the Credit Season comparison, with product IDs, published amounts, repayment periods and sources. Direct lenders and matching services are marked separately. For a specific amount and period use compare_loans, which checks both. Being listed does not imply eligibility.
- **Compare published loan terms** (`tools.mcp_server_compare_loans.get`): Search the South African loans in the Credit Season comparison by a whole amount in rand and an optional term in months, checked against published limits. Results separate confirmed ranges (matches) from products whose term or limit is unknown, conflicting or for repeat customers only (unconfirmed). They do not predict approval or rank by cost.
