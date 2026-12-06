# AI Use Policy Draft

Drafts a short AI use policy for a small business from eight questions. Free, answers not stored.

Hosted MCP server `https://igdigi.com/mcp/ai-policy`, listed in the official MCP registry as `com.igdigi/ai-use-policy`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get the AI use policy questionnaire** (`tools.ai_use_policy_get_policy_questions.get`): Returns the short questionnaire behind draft_ai_use_policy: eight questions for a small business (company name, industry, AI tools in use, kinds of data the team handles, allowed uses, prohibited uses, who approves new tools, review cadence). Each question has an id, plain wording, type, limits and an example. Call this first, ask the person the questions, then pass their answers to draft_ai_use_policy. Takes no arguments, makes no network calls, stores nothing.
