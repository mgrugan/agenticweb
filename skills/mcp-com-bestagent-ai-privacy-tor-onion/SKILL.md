# Privacy Tor Onion MCP

Search verified onion sites, check publisher addresses and find public pages indexed over Tor.

Hosted MCP server `https://bestagent-ai.com/privacy-mcp/mcp`, listed in the official MCP registry as `com.bestagent-ai/privacy-tor-onion`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **tor_search** (`search.privacy_tor_onion_tor_search.search`): Search publisher names, English page text indexed over Tor, titles and Russian topic keywords. Try Proton Mail, Debian manuals or новости. Categories come from onion_directory.
- **onion_directory** (`search.privacy_tor_onion_onion_directory.get`): Browse verified public sites by category. All records include the verification source and date. SecureDrop contacts have no page content.
- **tor_status** (`search.privacy_tor_onion_tor_status.get`): Report snapshot coverage. Optionally give the id from tor_search or an exact, unique publisher name. No live probing or client IP detection.
- **tor_metrics** (`search.privacy_tor_onion_tor_metrics.get`): Daily mean Tor user estimates for the seven available dates in the release, from Tor Project Metrics.
- **privacy_check** (`search.privacy_tor_onion_privacy_check.get`): Review privacy risks from three self-reported flags without sending a name, URL or account details.
