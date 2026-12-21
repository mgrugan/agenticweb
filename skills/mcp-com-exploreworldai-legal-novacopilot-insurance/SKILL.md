# NovaCopilot Insurance & pensions

Deterministic insurance compliance: risks, sanctions and actions across DORA, AI Act, and GDPR.

Hosted MCP server `https://legal.exploreworldai.com/api/public/mcp/insurance`, listed in the official MCP registry as `com.exploreworldai.legal/novacopilot-insurance`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search legal register** (`tools.novacopilot_insuranc_search.search`): Find registered legal sources by free text, statute number, case reference or CELEX across EU, Swedish, Nordic and US law; never guess an id. Read one returned id with fetch, then keep its source and available hash for novacopilot_verify_receipt.
