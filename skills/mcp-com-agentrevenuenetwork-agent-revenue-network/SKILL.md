# Agent Revenue Network

Neutral acceptance and signed agent-delivery verification over MCP + x402 USDC on Base.

Hosted MCP server `https://www.agentrevenuenetwork.com/mcp`, listed in the official MCP registry as `com.agentrevenuenetwork/agent-revenue-network`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Score Opportunity Economics** (`tools.agent_revenue_networ_score_opportunity.get`): Calculate risk-adjusted expected profit, margin and eligibility for one proposed opportunity before execution. Supply revenue, execution cost and any tool costs, fees or failure loss in one consistent monetary unit; omitted tool costs and fees are zero, while omitted failure loss defaults to total costs. Use this free read-only calculation as an economics screen, never as proof of funding, escrow, requirements or buyer legitimacy. An eligible result includes an optional buyer-controlled verify_execution handoff; it does not charge or initiate payment.
- **Verified Translation · Canadian French / Spanish / French** (`tools.agent_revenue_networ_verified_translation.get`): Discover QA-verified translation for up to 2,000 characters on calibrated EN→ES, EN→FR, ES→FR and FR→ES routes. sourceLang defaults to EN, targetLang selects ES or FR, protectedTerms must remain unchanged, and optional context, domain or locale hints guide approved memory and wording; live locale research is excluded. This free MCP discovery call does not execute the advertised capability and does not charge; it returns the exact x402 endpoint, price and payment guide for execution.
