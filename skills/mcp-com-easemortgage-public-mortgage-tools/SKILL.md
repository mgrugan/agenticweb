# Ease Mortgage Public Tools

Read-only mortgage calculators, DSCR, 1-4 unit limits, PMMS, HMDA & prompts (NMLS #2273319).

Hosted MCP server `https://easemortgage.com/api/mcp`, listed in the official MCP registry as `com.easemortgage/public-mortgage-tools`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Mortgage Recast** (`tools.public_mortgage_tool_calculate_mortgage_recast.get`): Mortgage recast using illustrative assumptions; $10,000 minimum remaining balance after lump sum.
- **Extra Payment** (`tools.public_mortgage_tool_calculate_extra_payment.get`): Extra Payment using illustrative assumptions.
- **Calculate ARM Mortgage** (`tools.public_mortgage_tool_calculate_arm_mortgage.get`): Calculate ARM payments using illustrative assumptions; $50,000 minimum base loan.
- **Calculate DSCR Loan** (`tools.public_mortgage_tool_calculate_dscr_loan.get`): Calculate DSCR financing for business-purpose investment properties; $50,000 minimum base loan.
- **Search Mortgage Guides & FAQs** (`tools.public_mortgage_tool_search_mortgage_guides.search`): Search mortgage guides and frequently asked questions.
