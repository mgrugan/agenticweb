# AI Visibility Check by HiVis

No-key AI-readiness checker for websites: 0-100 score, deep scan up to 7 pages, 6 read-only tools.

Hosted MCP server `https://hivisaisolutions.com/mcp`, listed in the official MCP registry as `com.hivisaisolutions/ai-visibility-check`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Prompts to test AI answers by hand** (`tools.ai_visibility_check_ai_test_prompts.get`): Returns 10 prompts (HiVis playbook mix: 4 best/near-me, 3 need/urgency, 2 comparison/reputation, 1 fact check; or the media template) and instructions for testing them by hand in ChatGPT, Google AI Mode and other engines. Fetches nothing and runs nothing.
