# Faceabot Network diagnostics

Ping, traceroute, DNS records and is-a-website-up checks for public addresses. Free, no key.

Hosted MCP server `https://faceabot.com/tools-mcp/network`, listed in the official MCP registry as `com.faceabot/network`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Ping a host (real ICMP, from probes worldwide)** (`tools.network_network_ping.get`): Real ICMP ping of a domain or public IP address from 1 to 5 probes of the Globalping network, anywhere in the world: reachable or not, packet loss and round-trip time (min/avg/max) per probe. Use when: you must check that a host answers, measure network latency to it from a country or region, or compare regions. Example: {"target":"8.8.8.8"} · {"target":"example.com","from":"Belgium","probes":2}
- **Traceroute to a host (from probes worldwide)** (`tools.network_network_traceroute.get`): Real traceroute to a domain or public IP address from 1 to 3 Globalping probes: every router (hop) on the way with its address, name and round-trip time, and whether the target was reached. Use when: you must see the network path to a server, where packets are lost or slow, or the route from a given country. Example: {"target":"example.com"} · {"target":"1.1.1.1","from":"Japan","protocol":"TCP"}
- **Is a website up? (HTTP status, redirects, response time)** (`tools.network_http_check.get`): Checks a web address right now: HTTP status, redirect chain, final address and response time, from Faceabot (Cloudflare network) — or, with "from", an HTTP HEAD request from Globalping probes in those places (to see if a site is down for everyone or only somewhere). The page content is not read. Use when: you must know if a website or API answers, why it redirects, or how fast it responds. Example: {"url":"https://example.com"} · {"url":"example.com","from":"Brazil, India"}
