# EU AI Act Explorer

Read-only EU AI Act (Reg. 2024/1689 as amended) answers, citing official sources

Hosted MCP server `https://mcp.euaiactlaw.com/mcp`, listed in the official MCP registry as `com.euaiactlaw/eu-ai-act-explorer`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **get_recital** (`tools.eu_ai_act_explorer_get_recital.get`): Get the full text of one recital of the EU AI Act.
- **search_text** (`tools.eu_ai_act_explorer_search_text.search`): Full-text search over articles, recitals and annexes of the EU AI Act. Returns ranked matches with snippets.
- **get_obligations** (`tools.eu_ai_act_explorer_get_obligations.get`): List the obligations for a role under the EU AI Act, optionally filtered by risk tier.
- **get_deadlines** (`tools.eu_ai_act_explorer_get_deadlines.get`): Show which EU AI Act application dates (Article 113) have been reached as of a given date: which phases apply and which do not yet apply. The Regulation itself entered into force on 1 August 2024; this tool reports dates of application, not entry into force.
