# gimmeclip

Video info, transcripts, trimmed share links and AI edits (captions, vertical) for public videos.

Hosted MCP server `https://gimmeclip.com/mcp`, listed in the official MCP registry as `com.gimmeclip/gimmeclip`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **How to pay with x402** (`media.gimmeclip_get_payment_options.get`): What to pay, and where, to buy a gimmeclip account (API key plus $5.00 of credit) or to add credit to the account of the API key in use, in USDC on Base with x402. This tool does not pay: it returns the exact x402 payment requirements (`accepts`) for an HTTP POST that an x402 client (for example x402-fetch) pays and sends with an X-PAYMENT header. Credit is 1.00 to 500 US dollars per top-up.
