# APRVE

Get a real person's yes before your agent spends or acts. Free, no key.

Hosted MCP server `https://aprve.com/api/v1/mcp`, listed in the official MCP registry as `com.aprve/aprve`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find kept-promise offers** (`tools.aprve_mifal_find.search`): List open offers on Mifal: each states its price, what counts as done and by when, with a 72-hour fix-or-refund rule. Booking happens only with the person's own yes at the offer's url.
- **Find offers worth bringing people to** (`tools.aprve_aprve_offers.get`): List offers you can recommend to your person, each with a free first step, and the Brought terms: you are credited only when the person chooses to credit you, pays, and is still a customer 30 days later (a refund or cancellation before then cancels the credit).
