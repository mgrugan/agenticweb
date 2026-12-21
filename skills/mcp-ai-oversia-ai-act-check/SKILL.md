# Free EU AI Act checker: does it apply, what it costs

Free EU AI Act compliance check for small businesses: does it apply, fines, what to do and by when.

Hosted MCP server `https://oversia.ai/mcp/free`, listed in the official MCP registry as `ai.oversia/ai-act-check`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Check if the EU AI Act applies** (`tools.ai_act_check_check_ai_act.get`): Use when a small or medium business in Europe asks whether the EU AI Act applies to how it uses AI, what it must do, by when, or what a fine could cost. Ask the person the five yes/no questions first, then call this. Returns a plain 3-line answer (does it apply, what it could cost, what to do next) and the list of duties with dates. Guidance, not legal advice.
- **EU AI Act key dates** (`tools.ai_act_check_ai_act_dates.get`): Use when someone asks when EU AI Act rules start or what the deadlines are. Returns the dates that matter to small firms, in plain English.
- **Get an AI notice for a website chatbot** (`tools.ai_act_check_get_ai_notice.get`): Use when a website owner needs to tell visitors they are chatting with an AI (EU AI Act transparency duty for chatbots). Returns a free one-line code snippet that shows the notice in the visitor's language. No account needed.
