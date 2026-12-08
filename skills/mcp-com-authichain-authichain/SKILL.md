# AuthiChain

Verification of signed records, plus an EU DPP check.

Hosted MCP server `https://authichain.com/mcp`, listed in the official MCP registry as `com.authichain/authichain`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **get_pricing** (`tools.authichain_get_pricing.get`): Free. Quotes without charging or authorizing payment the live x402 agent rail ($0.05 USDC on Base) and live human Stripe checkouts: $29 Starter Pack (100 generations, paid once) at https://authichain.com/checkout/starter and $299 EU DPP Readiness at https://authichain.com/checkout/dpp_readiness.
- **dpp_readiness_check** (`tools.authichain_dpp_readiness_check.get`): Free informational EU Digital Product Passport readiness questionnaire; this cannot issue a passport or certify compliance. Returns a 0-100 score, gaps, and the dated obligation for the product category (battery passport required from 18 February 2027; other categories are ESPR targets). Not legal advice.
- **negotiate** (`tools.authichain_negotiate.get`): Free, read-only, non-binding agent-to-agent capability/price-class quote. Returns available service, free vs separately authorized paid rail, and next step; never accepts terms, creates a commitment, transfers money, or calls an external service. This is NOT MCP initialize version negotiation.
