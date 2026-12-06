# Sidetrip demo: Less Annoying CRM

Unofficial read-only CRM demo on a seeded sample account. Built by Sidetrip Connect.

Hosted MCP server `https://demo-lacrm.sidetrip.ai/mcp`, listed in the official MCP registry as `ai.sidetrip.connect/lacrm`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **search_contacts** (`tools.lacrm_search_contacts.search`): Search Less Annoying CRM contacts and companies. query matches record fields. record_type is contacts or companies; omit it to search both. Returns at most 25 records (default 10).
