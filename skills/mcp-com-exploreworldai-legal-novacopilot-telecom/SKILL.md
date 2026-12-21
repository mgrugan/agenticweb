# NovaCopilot Telecom & digital infrastructure

Deterministic telecom compliance: obligations, risks, sanctions and actions.

Hosted MCP server `https://legal.exploreworldai.com/api/public/mcp/telecom`, listed in the official MCP registry as `com.exploreworldai.legal/novacopilot-telecom`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Analyse telecom & digital infrastructure compliance** (`tools.novacopilot_telecom_novacopilot_check_telecom_co.get`): NovaCopilot Risk Changes for Telecom & digital infrastructure: obligations, deadlines, sanctions and change status across NIS2, Data Act, ePrivacy and GDPR, with SHA-256 receipts. Always send business_activity (plain text); nothing else is required. jurisdiction: EU or ISO-2 (SE, DE, US); default EU. detail_level: default summary (Level 1-2, free); standard free 30/day; deep Level 3 $0.05 key/x402. node_id only from a prior answer: one rule, ignores focus, free. No company-profile inputs. Level 3-4: free trial key via novacopilot_get_trial_key {"ref":"mcp:telecom"}. Use when the business activ
- **List EU articles** (`tools.novacopilot_telecom_novacopilot_list_eu_articles.get`): Browse article numbers, headings and permanent NC-IDs across 35 EU acts with stored article text and open receipt checks. Receipt coverage varies by article and language; unverified content stays marked not verified yet. Use the returned act and article for a source-bound follow-up. For a full register node, find its id with search and read it with fetch.
- **Search legal register** (`tools.novacopilot_telecom_search.search`): Find registered legal sources by free text, statute number, case reference or CELEX across EU, Swedish, Nordic and US law; never guess an id. Read one returned id with fetch, then keep its source and available hash for novacopilot_verify_receipt.
