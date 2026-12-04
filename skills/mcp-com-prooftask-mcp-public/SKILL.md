# ProofTask public

Browse ProofTask result templates, check public result status and issuer keys. No sign-in needed.

Hosted MCP server `https://prooftask.com/mcp/public`, listed in the official MCP registry as `com.prooftask/mcp-public`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Browse public delivery templates** (`tools.mcp_public_findtemplates.search`): [No sign-in required] List every public delivery template with {} or filter by scenario and customer industry, for example {"query":"n8n","industry":"retail"}. Both filters apply. All matches arrive in one items array in catalog order, without relevance ranking. If empty, drop a filter. To check one saved slug and version, call getTemplate directly.
- **Download issuer verification keys** (`tools.mcp_public_gettrustbundle.get`): [No sign-in required] Download the current issuer keys online before verifying a saved result offline. Match the signature’s key ID in keys[] and confirm its SHA-256 fingerprint independently. If a saved bundle lacks that key, fetch the current bundle. Pass it with the exported record to /developers/verify-conformity.mjs. For the current state of a disclosed result, call getResultStatus.
