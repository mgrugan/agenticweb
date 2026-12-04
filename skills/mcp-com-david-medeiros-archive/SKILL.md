# David Medeiros Archive (read-only)

Read-only records on Medicaid disability money in 56 U.S. jurisdictions. A filing is not a finding.

Hosted MCP server `https://mcp.david-medeiros.com/mcp`, listed in the official MCP registry as `com.david-medeiros/archive`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search the Nov 23, 2026 proof chain** (`tools.archive_trace_proof_chain.get`): Read-only. Searches the published proof-chain dataset (what was reported, received and done, office by office) by office name, record id (for example pc-24a5451606ab) or agency control number. Returns at most 20 rows. A receipt is not an investigation.
- **Federal authorities cited by the archive** (`tools.archive_get_federal_authorities.get`): Read-only static list of federal citations with official .gov URLs, each labeled VERIFIED (text opened on the official source), plus one entry labeled as an untested legal question. No arguments.
