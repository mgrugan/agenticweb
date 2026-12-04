# Nymwell Lookup

Check domain availability and prices, and look up any domain's public records. Read-only.

Hosted MCP server `https://nymwell.com/mcp/lookup`, listed in the official MCP registry as `com.nymwell/lookup`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Suggest domain names** (`search.lookup_suggest_domains.get`): Use this when someone has a keyword or an idea but no name yet: returns domain names that fit it and can be registered now, with their prices.
- **Get domain ending details** (`search.lookup_get_tld_info.get`): Use this when someone asks what a domain ending (such as .com, .ai or .io) costs or what its rules are: registration, renewal and transfer price, allowed terms, days left to renew after expiry, WHOIS privacy, DNSSEC and HSTS preload.
