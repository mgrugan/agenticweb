# DotLadder Coach

Turn vague feedback into a three-question brief and map goals to next steps in English or Chinese.

Hosted MCP server `https://app.dotladder.com/agents/mcp`, listed in the official MCP registry as `com.dotladder.app/coach`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **revise_brief** (`places.coach_revise_brief.get`): “再改改” / “Still not right”: turn two vague rejections of a design, career offer or startup idea into a brief. First call {"scene":"design","vague_rounds":2}; for explicit requests use requested=true. Never guess answers. Ask one returned question, then wait.
