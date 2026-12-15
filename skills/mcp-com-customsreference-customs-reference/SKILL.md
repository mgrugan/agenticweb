# Customs Reference

Full US, UK and EU tariff codes, backed by customs rulings. Duty lookups and sanctions checks too.

Hosted MCP server `https://api.customsreference.com/mcp`, listed in the official MCP registry as `com.customsreference/customs-reference`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Show measured accuracy and data freshness** (`tools.customs_reference_track_record.get`): Use track_record when you need the service's measured accuracy and data freshness before deciding whether to rely on it. Use when: - You are evaluating this service for a pipeline and want its measured classification accuracy per destination, how often it answers, and how old each sanctions list and tariff is. - You hold a receipt and want the record as it stands now. Do not use: - Do not use track_record to look up data; it returns the service's own measurements only. - Do not call it per line item; accuracy changes weekly, so cache it for a day. - Do not read a high accuracy figure as a guar
