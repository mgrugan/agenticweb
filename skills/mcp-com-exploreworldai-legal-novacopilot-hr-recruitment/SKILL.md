# NovaCopilot HR, recruitment & staffing

Deterministic HR compliance: obligations, risks, sanctions and actions.

Hosted MCP server `https://legal.exploreworldai.com/api/public/mcp/hr-recruitment`, listed in the official MCP registry as `com.exploreworldai.legal/novacopilot-hr-recruitment`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List EU articles** (`tools.novacopilot_hr_recru_novacopilot_list_eu_articles.get`): Browse article numbers, headings and permanent NC-IDs across 35 EU acts with stored article text and open receipt checks. Receipt coverage varies by article and language; unverified content stays marked not verified yet. Use the returned act and article for a source-bound follow-up. For a full register node, find its id with search and read it with fetch.
- **Fetch register node** (`tools.novacopilot_hr_recru_fetch.get`): Read the exact layer:id returned by search and receive the registered node, primary source, reading date and available provenance hash. Check a saved answer hash with novacopilot_verify_receipt. Deep relations and change watch are HTTP REST API endpoints on https://legal.exploreworldai.com, not MCP tools in tools/list: GET /api/public/v1/compliance-chain and GET /api/public/v1/risk-changes, called with header x-partner-key from novacopilot_get_trial_key.
