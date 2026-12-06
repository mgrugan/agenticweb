# Bidit

Get private offers from local businesses in Canada for a job you describe, then choose on Bidit.

Hosted MCP server `https://justbidit.ai/mcp`, listed in the official MCP registry as `ai.justbidit/bidit`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find Bidit category** (`tools.bidit_find_category.search`): Maps the customer's own words to a Bidit category. Returns petal_id, whether the category accepts requests (accepting_requests), field values found in the text (prefilled_fields) and the required fields still missing (missing_required). If nothing matches confidently it returns the list of categories instead. Health is web-only and returns a message instead of a form.
