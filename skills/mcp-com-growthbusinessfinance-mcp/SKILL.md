# Growth Business Finance

UK business finance: facility types, indicative sizes and an enquiry to a broker.

Hosted MCP server `https://mcp.growthbusinessfinance.com/mcp`, listed in the official MCP registry as `com.growthbusinessfinance/mcp`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Explain a facility type** (`finance.mcp_explain_facility.get`): Use this when a user asks how one type of business finance works. Returns a summary, how it works, typical uses, who it suits, what lenders usually look at and indicative terms for the chosen facility type, taken from growthbusinessfinance.com. General information, not advice.
- **Estimate an indicative facility size** (`finance.mcp_estimate_size.get`): Use this when a user wants a rough idea of how much a facility type could raise against a figure they know, such as their debtor book, stock value, asset cost, property value or EBITDA. Applies only the advance rates and loan-to-value figures published on growthbusinessfinance.com and returns an indicative amount with its source page. Always indicative and subject to lender assessment; if the website publishes no figure for that facility type, it says so instead of estimating.
- **Example deals** (`finance.mcp_example_deals.get`): Use this when a user asks for examples of business finance deals. Returns up to three anonymous, published stories of completed deals that Growth Business Finance arranged, optionally filtered by facility type or sector. They are a selection, with no client or lender names.
