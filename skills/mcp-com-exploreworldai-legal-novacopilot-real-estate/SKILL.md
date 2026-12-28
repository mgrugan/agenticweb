# NovaCopilot Real estate, construction & PropTech

Deterministic real estate compliance: obligations, risks, sanctions and actions.

Hosted MCP server `https://legal.exploreworldai.com/api/public/mcp/real-estate`, listed in the official MCP registry as `com.exploreworldai.legal/novacopilot-real-estate`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search legal register** (`tools.novacopilot_real_est_search.search`): Find registered legal sources by free text, statute number, case reference or CELEX across EU, Swedish, Nordic and US law; never guess an id. Read one returned id with fetch, then keep its source and available hash for novacopilot_verify_receipt.
- **Fetch register node** (`tools.novacopilot_real_est_fetch.get`): Read the exact layer:id returned by search and receive the registered node, primary source, reading date and available provenance hash. Check a saved answer hash with novacopilot_verify_receipt. Deep relations and change watch are HTTP REST API endpoints on https://legal.exploreworldai.com, not MCP tools in tools/list: GET /api/public/v1/compliance-chain and GET /api/public/v1/risk-changes, called with header x-partner-key from novacopilot_get_trial_key.
