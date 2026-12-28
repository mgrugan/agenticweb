# NovaCopilot SaaS, cloud & AI companies

Deterministic SaaS compliance: obligations, risks, sanctions and actions.

Hosted MCP server `https://legal.exploreworldai.com/api/public/mcp/saas`, listed in the official MCP registry as `com.exploreworldai.legal/novacopilot-saas`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Analyse saas, cloud & ai companies compliance** (`tools.novacopilot_saas_novacopilot_check_saas_compl.get`): NovaCopilot Risk Changes for SaaS, cloud & AI companies: obligations, deadlines, sanctions and change status across AI Act, GDPR, Data Act, CRA and NIS2, with SHA-256 receipts. Always send business_activity (plain text); nothing else is required. jurisdiction: EU or ISO-2 (SE, DE, US); default EU. detail_level: default summary (Level 1-2, free); standard free 30/day; deep Level 3 $0.05 key/x402. node_id only from a prior answer: one rule, ignores focus, free. No company-profile inputs. Level 3-4: free trial key via novacopilot_get_trial_key {"ref":"mcp:saas"}. Use when the business activity is
- **Verify a NovaCopilot SHA-256 receipt** (`tools.novacopilot_saas_novacopilot_verify_receipt.get`): Verifies a saved NovaCopilot answer_sha256 or block hash after triage or fetch against the current register and returns status, read date and freshness without claiming source verification. hash: 64-char hex or 'sha256:'-prefixed answer_sha256 or core_sha256.
