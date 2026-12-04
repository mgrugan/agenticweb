# PlanLimits

AI coding plan limits (Claude Code, Codex, Cursor, Copilot): router, picker, status, budget check

Hosted MCP server `https://planlimits.app/mcp`, listed in the official MCP registry as `app.vercel.planlimits-rpatel021/planlimits`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List all AI coding plans** (`developer.planlimits_list_plans.get`): All tracked AI coding tools (Claude Code, Codex, Cursor, Copilot, Gemini Code Assist, Antigravity, Windsurf) with every plan: price, stated usage limits, window, models, source URL and checked date. Undisclosed values say "not disclosed".
- **Recent plan/limit changes** (`developer.planlimits_get_recent_changes.get`): Dated change log of AI coding plan and usage-limit changes, newest first, each with a vendor source.
- **Plans within a monthly budget** (`developer.planlimits_recommend_plan.get`): Plans priced at or under a monthly USD budget, highest price first (same logic as the PlanLimits budget picker).
- **Pick the cheapest AI coding plan that fits** (`developer.planlimits_pick_plan.get`): Answers 4 questions and returns the cheapest fitting plan with reasons, up to 3 alternatives and source links (same logic as https://planlimits.app/picker/). interface: terminal | ide | any; budget_usd: monthly USD; usage: light | daily | heavy (usage rule is a labeled rule of thumb); who: individual | team.
- **Live vendor status (outages/incidents)** (`developer.planlimits_get_service_status.get`): Live operational status and open incidents from official vendor status pages (Claude/Anthropic, OpenAI/Codex, Cursor, GitHub Copilot, Google Cloud Gemini/Vertex AI, Windsurf). Outages only: it does not detect throttling or per-account limits. provider one of: anthropic, openai, cursor, github, google, windsurf (or a tool id); omit for all.
