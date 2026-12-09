# LeakGuard

Find and redact leaked secrets, wallet keys and PII before an AI agent sends text.

Hosted MCP server `https://api.youraitools.co/leakguard/mcp`, listed in the official MCP registry as `co.youraitools/leakguard`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Check text for leaked secrets before sending it** (`search.leakguard_scan_for_leaks.get`): Check text BEFORE your agent sends it to an LLM, tool, log or webhook: finds crypto wallet keys (BIP39 seed phrases with checksum, EVM/Solana private keys, WIF, xprv), API secrets (GitHub, AWS, Stripe, OpenAI, Anthropic, Slack, Telegram, npm, JWT, PEM) and PII (cards, IBAN, SSN, email, phone). Free preview tier: verdict, safe_to_send and counts by type (text up to 8192 bytes). Redacted text: paid x402 endpoint /v1/lite ($0.005); JSON payloads and live balances of wallets whose keys leaked: /v1/scan ($0.02).
