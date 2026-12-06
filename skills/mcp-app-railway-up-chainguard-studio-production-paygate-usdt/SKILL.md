# PayGate USDT 7-Chain Payment Gateway

8-tool non-custodial 7-chain crypto checkout (USDT/USDC/ETH/SOL/BTC), webhooks & x402 paywalls.

Hosted MCP server `https://chainguard-studio-production.up.railway.app/paygate/mcp`, listed in the official MCP registry as `app.railway.up.chainguard-studio-production/paygate-usdt`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List & Filter PayGate USDT/USDC Invoices** (`finance.paygate_usdt_list_usdt_invoices.get`): List and filter PayGate USDT/USDC invoices by `merchant_wallet`, settlement `status` (`pending`, `paid`, `expired`), or `customer_ref`. Read-only query returning up to `limit` most recent invoices in reverse chronological order (unlimited free calls, no authentication required). Returns JSON with `ok` (boolean), `count` (integer), and `invoices` array.
