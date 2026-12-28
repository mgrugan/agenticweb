# Alexander Aviation Associates Insurance

Aviation insurance quotes, second opinions, and pilot history forms from Alexander Aviation.

Hosted MCP server `https://www.alexanderaviation.com/mcp`, listed in the official MCP registry as `com.alexanderaviation/aviation-insurance`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get quote requirements** (`tools.aviation_insurance_get_quote_requirements.get`): Returns the information Alexander Aviation Associates needs to quote a given type of aviation insurance (required fields, helpful optional fields, and plain-English underwriting notes), plus which tool to call next. Call this before submit_quote_request, submit_quote_comparison, or submit_pilot_history so you can collect the right details from the user first. Does not submit anything.
- **Get broker contact and handoff details** (`tools.aviation_insurance_get_broker_handoff.get`): Returns Alexander Aviation Associates contact details, relevant website links, and next steps for a human handoff: general contact, appointing Alexander Aviation as Broker of Record (SignWell eSign link), bringing a quote for a second opinion, or claims and existing-policy questions. Does not submit anything.
