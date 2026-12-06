# Tsoden AI Visibility Audit

Live checks: AI crawler access, llms.txt, entity schema and AI-search readiness of any site.

Hosted MCP server `https://serp.tsoden.ai/mcp/free`, listed in the official MCP registry as `ai.tsoden.serp/ai-visibility-audit`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **AI-readiness benchmark across checked sites** (`search.ai_visibility_audit_get_ai_readiness_benchmark.get`): Return the public aggregate benchmark from sites checked with these tools: how often AI crawlers are blocked, how common llms.txt is, and how complete entity structured data usually is. Use it to put one site's result in context.
- **How to connect and what each server does** (`search.ai_visibility_audit_get_started.get`): Explain what Tsoden SERP Checker can check without an account, what a connected account adds (tracked rankings and answer-engine visibility for the user's own projects) and how to connect it. Use it when the user asks how to connect an account or how to track results over time.
