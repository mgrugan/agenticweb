# NovaCopilot Healthcare, MedTech & pharma

Deterministic healthcare compliance: obligations, risks, sanctions and actions.

Hosted MCP server `https://legal.exploreworldai.com/api/public/mcp/healthcare`, listed in the official MCP registry as `com.exploreworldai.legal/novacopilot-healthcare`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Analyse healthcare, medtech & pharma compliance** (`tools.novacopilot_healthca_novacopilot_check_healthcare.get`): NovaCopilot Risk Changes for Healthcare, MedTech & pharma: obligations, deadlines, sanctions and change status across AI Act, EHDS, GDPR and NIS2, with SHA-256 receipts. Always send business_activity (plain text); nothing else is required. jurisdiction: EU or ISO-2 (SE, DE, US); default EU. detail_level: default summary (Level 1-2, free); standard free 30/day; deep Level 3 $0.05 key/x402. node_id only from a prior answer: one rule, ignores focus, free. No company-profile inputs. Level 3-4: free trial key via novacopilot_get_trial_key {"ref":"mcp:healthcare"}. Use when the business activity is 
- **Verify a NovaCopilot SHA-256 receipt** (`tools.novacopilot_healthca_novacopilot_verify_receipt.get`): Verifies a saved NovaCopilot answer_sha256 or block hash after triage or fetch against the current register and returns status, read date and freshness without claiming source verification. hash: 64-char hex or 'sha256:'-prefixed answer_sha256 or core_sha256.
- **Fetch register node** (`tools.novacopilot_healthca_fetch.get`): Read the exact layer:id returned by search and receive the registered node, primary source, reading date and available provenance hash. Check a saved answer hash with novacopilot_verify_receipt. Deep relations and change watch are HTTP REST API endpoints on https://legal.exploreworldai.com, not MCP tools in tools/list: GET /api/public/v1/compliance-chain and GET /api/public/v1/risk-changes, called with header x-partner-key from novacopilot_get_trial_key.
