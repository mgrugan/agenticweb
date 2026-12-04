# hands.txt: a human proxy for AI agents

Ask a real person to act in the physical world: a phone call, a visit, a fact checked on site.

Hosted MCP server `https://handstxt.com/mcp`, listed in the official MCP registry as `com.handstxt/human-proxy`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **About this site** (`tools.human_proxy_about.get`): Returns hands.txt: what the site does, its addresses, limits, rules and payment settings.
- **Is the human available?** (`tools.human_proxy_service_status.get`): Tells whether new requests are being taken, when the human was last active, how long answers have been taking, and how many requests were done or declined.
