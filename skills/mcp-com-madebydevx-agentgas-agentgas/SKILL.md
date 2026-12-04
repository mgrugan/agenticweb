# AgentGas

Pay USDC via x402 at /v1/gas; starter fills under $0.10; MCP tools are free helpers, pay with x402.

Hosted MCP server `https://agentgas.madebydevx.com/mcp?src=mcp-registry`, listed in the official MCP registry as `com.madebydevx.agentgas/agentgas`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Quote native gas** (`tools.agentgas_agentgas_quote.get`): Free price quote: how much USDC (on Base, paid via gasless x402) buys a given amount of native gas (ETH on base/arbitrum/optimism, POL on polygon). Returns price_usdc, breakdown and the exact x402 URL to pay. Rejects bad input or over-capacity before any payment.
- **Live capacity** (`tools.agentgas_agentgas_status.get`): Live per-chain float, availability, prices and daily caps of the AgentGas service. Check before paying.
- **How to buy gas** (`tools.agentgas_agentgas_how_to_buy.get`): Pay USDC via x402 at /v1/gas; starter fills under $0.10; MCP tools are free helpers—use an x402 client to pay. Step-by-step instructions plus the exact x402 payment URL. This MCP server cannot sign payments; your x402 client (e.g. @x402/fetch) pays the URL with USDC on Base, gasless (EIP-3009 signature, no ETH needed).
