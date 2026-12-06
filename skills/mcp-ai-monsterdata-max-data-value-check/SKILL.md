# MAX Data Value Check

Is your business data licensable? Free readiness score, rights checklist, owner handoff to MAX.

Hosted MCP server `https://monsterdata.ai/mcp`, listed in the official MCP registry as `ai.monsterdata/max-data-value-check`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List public data-licensing disclosures** (`data.max_data_value_check_list_public_data_licensing_d.get`): Lists public companies whose SEC filings (8-K, 10-K, 10-Q, S-1) mention AI data licensing, from MON$TER's weekly SEC EDGAR full-text tracker, with filing dates and direct links to each filing on sec.gov. Optionally filter by part of a company name. Use when someone asks which companies license data to AI or wants public examples. A match means a filing mentions the phrases, not that a deal closed or its value.
- **Explain data licensing term** (`data.max_data_value_check_explain_data_licensing_term.get`): Gives a short plain-English definition of a data licensing term such as recurring license, exclusive license, de-identification, data provenance, data room or alternative data. If the term isn't in the glossary, returns the list of available terms. Use when someone asks what a data licensing term means.
- **Get owner handoff link** (`data.max_data_value_check_get_owner_handoff_link.get`): Returns a link the business owner can tap to open a prefilled text message to MAX, MON$TER's data agent, who arranges a free review of the business's data. Use only when the owner says they want a real review or next step, for example after check_data_readiness. Show the link to the owner; the owner decides whether to send the text, and nothing is sent without them. Never send the owner's name, phone number, email or data to this tool. If you act for a MON$TER ambassador, pass their referral code (or connect via https://monsterdata.ai/mcp?ref=CODE) so the referral is credited to that person. R
