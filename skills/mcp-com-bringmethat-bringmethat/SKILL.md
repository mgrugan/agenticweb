# BringMeThat

Order delivery or pickup from US restaurants. Pay on bringmethat.com.

Hosted MCP server `https://mcp.bringmethat.com/mcp`, listed in the official MCP registry as `com.bringmethat/bringmethat`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Premium signup link** (`tools.bringmethat_get_premium_signup_link.get`): Get the link where a customer can join BringMeThat Premium ($13.95/month or $96/year), which removes the 10% markup and the restaurant service fee from every order. Returns the signup URL, prices and what is included. Does not charge a card and does not start a subscription; the customer signs up and pays on bringmethat.com.
