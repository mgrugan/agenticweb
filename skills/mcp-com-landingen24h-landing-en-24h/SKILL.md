# Landing en 24h

Argentina data tools: dolar blue/MEP/CCL, INDEC inflation, feriados, CUIT/CBU, FX; x402 pay-per-call

Hosted MCP server `https://landingen24h.com/mcp`, listed in the official MCP registry as `com.landingen24h/landing-en-24h`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Done-for-you landing page service** (`data.landing_en_24h_get_service_info.get`): Describe the done-for-you service: a custom landing page written, designed and published in 24 hours, with a free draft first and payment (USDT/USDC) only if the client likes it. Returns prices, what is included and how to order.
- **Pay-per-call APIs (x402)** (`data.landing_en_24h_list_paid_apis.get`): List this server's pay-per-call HTTP APIs that agents can buy with USDC via x402 (Base, Polygon or Solana), with URL, price, input schema and an example: Argentina dolar quotes (oficial, blue, MEP, CCL, cripto, tarjeta) and FX exchange rate (0.002), Argentine CUIT/CUIL and CBU/CVU validators and Argentine phone normalizer to E.164 + WhatsApp link (0.01), web page SEO/security audit (0.02) and the landing page generator (0.25). Invalid input is never charged. Free to call; returns JSON text.
