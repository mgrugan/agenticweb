# Andes Protocol - Chilean issuers (CMF)

Chilean issuers (CMF): owners, board, IFRS figures, filings and their text, sanctions.

Hosted MCP server `https://mcp.andesprotocol.com/cmf/mcp`, listed in the official MCP registry as `com.andesprotocol/cmf`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List Chilean securities issuers** (`tools.cmf_cmf_list_issuers.get`): Use this to find a Chilean company registered with the CMF (the financial regulator) when you do not know its RUT, or to see the whole universe of active securities issuers (about 340: listed companies, bond issuers, pension fund managers, utilities). Pass query with part of the legal name (e.g. 'aguas', 'sonda') or of the RUT; leave it empty to list all. Returns RUT and legal name, with the registry's source_url. Access: open to anonymous agents (rate-limited); a free AndesPass key raises the limit.
