# Ghana Scam Check

Compares a message with fraud patterns reported in Ghana and says where to report.

Hosted MCP server `https://kwekuanansi.ai/mcp/scam-check`, listed in the official MCP registry as `ai.kwekuanansi/scam-check`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Common scams in Ghana** (`tools.scam_check_scams_list_patterns.get`): Use this when someone asks which mobile-money or online frauds are common in Ghana, or how a named one works (for example the "wrong transfer" call, SIM swap, or a prize that needs a payment). Do not use it for fraud outside Ghana, and do not present the list as complete: it covers patterns the authorities and networks have described.
- **Where to report fraud in Ghana** (`tools.scam_check_scams_where_to_report.get`): Use this when someone in Ghana asks where to report mobile-money or online fraud, or what to do after sending money to a fraudster. It gives the reporting channels of the Cyber Security Authority, the networks, the police and the Bank of Ghana, and the steps to take in order. Do not use it for other countries, and do not suggest that money will be recovered: the authorities say recovery is difficult once money is withdrawn.
