# NovaCopilot Energy, power & critical infrastructure

Deterministic energy compliance: obligations, risks, sanctions and actions.

Hosted MCP server `https://legal.exploreworldai.com/api/public/mcp/energy`, listed in the official MCP registry as `com.exploreworldai.legal/novacopilot-energy`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Analyse energy, power & critical infrastructure compliance** (`tools.novacopilot_energy_novacopilot_check_energy_com.get`): NovaCopilot Risk Changes for Energy, power & critical infrastructure: obligations, deadlines, sanctions and change status across NIS2, AI Act, Data Act and CSRD, with SHA-256 receipts. Always send business_activity (plain text); nothing else is required. jurisdiction: EU or ISO-2 (SE, DE, US); default EU. detail_level: default summary (Level 1-2, free); standard free 30/day; deep Level 3 $0.05 key/x402. node_id only from a prior answer: one rule, ignores focus, free. No company-profile inputs. Level 3-4: free trial key via novacopilot_get_trial_key {"ref":"mcp:energy"}. Use when the business a
- **Verify a NovaCopilot SHA-256 receipt** (`tools.novacopilot_energy_novacopilot_verify_receipt.get`): Verifies a saved NovaCopilot answer_sha256 or block hash after triage or fetch against the current register and returns status, read date and freshness without claiming source verification. hash: 64-char hex or 'sha256:'-prefixed answer_sha256 or core_sha256.
- **Search legal register** (`tools.novacopilot_energy_search.search`): Find registered legal sources by free text, statute number, case reference or CELEX across EU, Swedish, Nordic and US law; never guess an id. Read one returned id with fetch, then keep its source and available hash for novacopilot_verify_receipt.
