# BusyIP

Prepaid residential and mobile proxies: live capacity, pricing, targeting and account tools.

Hosted MCP server `https://busyip.com/mcp`, listed in the official MCP registry as `com.busyip/mcp`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **About BusyIp** (`tools.mcp_busyip_overview.get`): What busyip is, where the IPs come from, and the limits worth knowing before you commit. Start here for anyone who is not signed in. Includes the consent model and the honest availability figure — this is a small fleet, not a forty-million-IP pool.
- **How to sign in** (`tools.mcp_busyip_sign_in.get`): How a person signs in to BusyIP from an agent or integration — use this before an account tool. OAuth 2.1 with PKCE and dynamic client registration (discovery URLs included), a personal token for clients without OAuth, and the web sign-in page. No tool ever takes a password.
- **Prepaid packs** (`tools.mcp_busyip_pricing.get`): Current prepaid packs with byte counts and prices in USD, plus the $5 starter pack. There is no free trial. Prices come from the live catalogue, not from a cached copy. Bytes never expire and there is no subscription.
- **Live fleet capacity** (`tools.mcp_busyip_capacity.get`): What the fleet can reach RIGHT NOW: how many exits are online, by country and by network type, per country by type (byCountryType; "<3" means 1 or 2, not 0), and how many can carry UDP to websites (udpCapableExits). Changes minute to minute. Use it before promising a country or UDP — asking for one with no exit online returns no_capacity rather than an IP from somewhere else.
- **How traffic is metered** (`tools.mcp_busyip_metering.get`): Exactly how bytes are counted and why our figure reads above your own counter. Includes the measured numbers rather than a range: the gap is driven by how much you move per connection.
- **Targeting syntax** (`tools.mcp_busyip_targeting.get`): The username syntax for choosing a country, a network type, and a sticky session. Targeting lives in the username, so any client that takes a proxy URI can use it with no SDK.
