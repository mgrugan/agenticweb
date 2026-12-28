# APRVE

Get a real person's yes before your agent spends or acts. Free, no key.

Hosted MCP server `https://aprve.com/api/v1/mcp`, listed in the official MCP registry as `com.aprve/aprve`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Check a yes** (`tools.aprve_aprve_ask_status.get`): Check an ask. response says what was answered, and responder_verified whether an account stands behind it; authorization says whether you may act. status is waiting, approved, denied, responded_yes, responded_no, revoked or expired. A no-key ask never authorizes. When proceed is true, redeem it once with aprve_ask_consume right before you act; pass terms_hash to require the exact terms you were approved for. To see a finished answer first, pass the sample id ask_000000000000000000000000.
- **Check when bytes existed** (`tools.aprve_time_verify.get`): Check a SHA-256 hash with SoulInTime. Returns the Bitcoin block it existed by, and a cite line, only when confirmed. Example that is already confirmed: 019bd3056ae35f6eee3f61fcabdaabcfe5f374c07168a7e4d6fa38a828cbac2f.
- **Find kept-promise offers** (`tools.aprve_mifal_find.search`): List open offers on Mifal: each states its price, what counts as done and by when, with a 72-hour fix-or-refund rule. Booking happens only with the person's own yes at the offer's url.
- **Find offers worth bringing people to** (`tools.aprve_aprve_offers.get`): List offers you can recommend to your person, each with a free first step, and the Brought terms: you are credited only when the person chooses to credit you, pays, and is still a customer 30 days later (a refund or cancellation before then cancels the credit).
