# FixBridge

US appliance error codes, likely causes, repair-cost ranges and repair-or-replace answers.

Hosted MCP server `https://fixbridgeai.com/mcp`, listed in the official MCP registry as `com.fixbridgeai/fixbridge`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List symptoms and follow-up questions for an appliance** (`tools.fixbridge_list_symptoms.get`): Lists the problems FixBridge covers for an appliance when there is no error code (e.g. 'my fridge is warm', 'dryer won't heat', 'washer leaks'), each with an id and the follow-up questions that narrow down the cause. These symptom ids and question ids are the inputs diagnose_symptom takes.
