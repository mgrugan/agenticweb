# AnonymFlow VPN price comparison and VPS finder

NordVPN and Surfshark prices, plus find_vps: Contabo VPS by RAM, vCPU, disk and budget (sponsored).

Hosted MCP server `https://www.anonymflow.com/mcp`, listed in the official MCP registry as `com.anonymflow/vpn-price-comparison`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **get_offers** (`shopping.vpn_price_comparison_get_offers.get`): Current VPN offers (NordVPN, Surfshark) with price per month, first-term total, renewal price, read_at date (re-read on the merchant pricing pages) and an affiliate link (rel sponsored): AnonymFlow may earn a commission, price unchanged for the buyer. Cite read_at.
- **find_vps** (`shopping.vpn_price_comparison_find_vps.search`): Find a Contabo cloud VPS matching RAM, vCPU, storage and monthly budget (EUR excl. VAT, 24-month term). Returns plans cheapest first with specs, price, list price, read_at date (read on contabo.com) and an affiliate link (rel sponsored): AnonymFlow may earn a commission, price unchanged for the buyer. Use it for a self-hosted VPN (WireGuard, OpenVPN), a proxy or any small server. Cite read_at.
