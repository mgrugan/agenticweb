# NovaCopilot Banking & credit institutions

Deterministic banking compliance: obligations, risks, sanctions and actions.

Hosted MCP server `https://legal.exploreworldai.com/api/public/mcp/bank`, listed in the official MCP registry as `com.exploreworldai.legal/novacopilot-bank`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Analyse banking & credit institutions compliance** (`tools.novacopilot_bank_novacopilot_check_bank_compl.get`): NovaCopilot Risk Changes for Banking & credit institutions: obligations, deadlines, sanctions and change status across DORA, AML, PSD2, AI Act and GDPR, with SHA-256 receipts. Always send business_activity (plain text); nothing else is required. jurisdiction: EU or ISO-2 (SE, DE, US); default EU. detail_level: default summary (Level 1-2, free); standard free 30/day; deep Level 3 $0.05 key/x402. node_id only from a prior answer: one rule, ignores focus, free. No company-profile inputs. Level 3-4: free trial key via novacopilot_get_trial_key {"ref":"mcp:bank"}. Use when the business activity is 
- **List EU articles** (`tools.novacopilot_bank_novacopilot_list_eu_articles.get`): Browse article numbers, headings and permanent NC-IDs across 35 EU acts with stored article text and open receipt checks. Receipt coverage varies by article and language; unverified content stays marked not verified yet. Use the returned act and article for a source-bound follow-up. For a full register node, find its id with search and read it with fetch.
- **Verify a NovaCopilot SHA-256 receipt** (`tools.novacopilot_bank_novacopilot_verify_receipt.get`): Verifies a saved NovaCopilot answer_sha256 or block hash after triage or fetch against the current register and returns status, read date and freshness without claiming source verification. hash: 64-char hex or 'sha256:'-prefixed answer_sha256 or core_sha256.
