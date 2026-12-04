# Proofestry

Provenance and metadata tools for AI agents. Paid tools use x402 (USDC) at /mcp/<tool>.

Hosted MCP server `https://api.proofestry.dev/mcp`, listed in the official MCP registry as `com.proofestry/proofestry`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List compliance profiles** (`tools.proofestry_list_compliance_profiles.get`): Free. The compliance profiles `mark_content` can apply, the layers each uses, the regulatory basis, and whether they are beta (until the signer is on the C2PA trust list). MCP tool: `list_compliance_profiles`.
