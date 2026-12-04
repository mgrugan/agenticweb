# Agent safety checks: prompt-injection scan, honeypot check, x402 preflight + crypto data (USDC/x402)

Checks before an agent acts: prompt-injection scan, honeypot check, x402 preflight. 3 free calls.

Hosted MCP server `https://angel.oroboros-design.com/agenten/signal/mcp`, listed in the official MCP registry as `com.oroboros-design.angel/tradesignal`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **TradeSignal: registry** (`finance.tradesignal_get_registry.get`): Free: every endpoint payable through this cashier with price tiers, pack calls and its agent.md; verified numbers (latency, failure rate, price history, payer trend) cost one registry_metrics call. After: registry_metrics for the endpoint you want to rely on.
