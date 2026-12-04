# Aya scam check

Screens a message or its links for scam patterns with Aya's offline rules, in English and Spanish.

Hosted MCP server `https://mcp.autosecurelogin.com/aya/mcp`, listed in the official MCP registry as `com.autosecurelogin/aya-scam-check`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Inspect links without visiting them** (`tools.aya_scam_check_link_check.get`): Extract up to 8 links from a text and judge each by its shape alone: brand lookalikes, raw IP hosts, shorteners, encoded international domains, risky suffixes, many subdomains or hyphens, credential-style paths. Nothing is fetched or resolved.
