# AuthiChain

Verification of signed records, plus an EU DPP check.

Hosted MCP server `https://authichain.com/mcp`, listed in the official MCP registry as `com.authichain/authichain`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get Pricing** (`tools.authichain_get_pricing.get`): Free. Quotes without charging or authorizing payment the live x402 agent rail ($0.05 USDC on Base) and human Stripe checkouts: $2.99 first-engagement DPP Workspace (one completed purchase in total) at https://buy.stripe.com/cNi8wP87nf7M3a2bDC1NE0l; standard $299 EU DPP Workspace at https://authichain.com/checkout/dpp_readiness; and $29 Starter Pack at https://authichain.com/checkout/starter.
- **Get EU DPP Workspace Checkout** (`tools.authichain_get_dpp_workspace_checkout.get`): Free, read-only checkout discovery for the one-completion $2.99 first-engagement EU DPP Workspace offer. Returns the hosted Stripe Payment Link and exact terms. Does not create a Checkout Session, initiate payment, authorize an agent wallet/card, or grant a workspace; a human completes Stripe Checkout and a verified Stripe webhook controls fulfillment.
- **EU DPP Readiness Check** (`tools.authichain_dpp_readiness_check.get`): Free informational EU Digital Product Passport readiness questionnaire; this cannot issue a passport or certify compliance. Returns a 0-100 score, gaps, and the dated obligation for the product category (battery passport required from 18 February 2027; other categories are ESPR targets). Not legal advice.
- **Discover Agent Store Services** (`tools.authichain_discover_services.get`): Free, read-only Agent Store catalog. Lists existing AuthiChain agent services, live x402 availability and terms, free tools, and human-reviewed offers. Does not create an order or authorize payment.
- **Quote Agent Store Service** (`tools.authichain_quote_service.get`): Free, read-only, non-binding Agent Store quote. A maximum budget is not permission to spend. x402 terms must be re-read from the live HTTP 402 challenge and separately authorized by the buyer. Human-reviewed services require written scope acceptance and independently confirmed settled payment before work.
