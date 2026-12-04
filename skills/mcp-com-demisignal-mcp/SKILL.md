# DemiSignal

Check a domain's DMARC, SPF, DKIM, MX, BIMI and MTA-STS records. Generate SPF and DMARC records.

Hosted MCP server `https://demisignal.com/mcp?utm_source=mcp-registry`, listed in the official MCP registry as `com.demisignal/mcp`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Generate a DMARC record** (`tools.mcp_generate_dmarc_record.get`): Build a DMARC TXT record and the host to publish it at, from a policy and the addresses that should receive aggregate reports. Notes what the record does not cover yet. Computes from the arguments only; nothing is looked up or stored.
