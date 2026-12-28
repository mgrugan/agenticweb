# callshop: AI model deprecation check

Finds deprecated or retired AI model names in code: shutdown date, replacement, source link. Free.

Hosted MCP server `https://callshop.cloud/mcp/sunset`, listed in the official MCP registry as `cloud.callshop/ai-model-deprecation-sunset-check`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find deprecated AI models and APIs in your code** (`developer.ai_model_deprecation_find_sunsets.search`): Use this before editing a repository that calls AI models, or in CI, because model names you learned in training may have been switched off since. Send the text of one or more files. Returns the line, shutdown date, days left, official replacement and source link for each listed name, for OpenAI, Anthropic, Gemini, Vertex, Azure (OpenAI's models only), Bedrock, Mistral, Cohere, Together, Cloudflare and xAI. The status earliest_end_date_passed (verdict something_may_have_ended) means that only the earliest possible day is over: read the date on the official page now. The same model can end on d
- **AI models and APIs that shut down soon** (`developer.ai_model_deprecation_upcoming_sunsets.get`): Use this to see which AI models and API addresses end soon, before choosing a model or in a weekly check. Optional: days (default 60) and provider. Returns them by provider and date with the official replacement and link, and when the list was last checked. To check code instead, call find_sunsets. For an email or a webhook call when a model is retired, see aideprecations.com (no account; we checked its dates, not its alerts). 200 free calls a day shared by these tools.
