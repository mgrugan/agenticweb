# Kliqo AI

Free AI visibility checks, then see if ChatGPT and Google AI name you or your competitors instead.

Hosted MCP server `https://kliqo.ai/mcp`, listed in the official MCP registry as `ai.kliqo/ai-visibility`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List AI crawlers** (`tools.ai_visibility_list_ai_crawlers.get`): List the AI crawlers that decide AI search visibility: who runs each, what it does (builds a search index, fetches a page when a user asks, or collects training data), whether it follows robots.txt, its documentation, and how to verify it. Use this for questions like "what is OAI-SearchBot?", "which bots does ChatGPT use?" or "which AI bots should I allow?".
- **Write robots.txt rules for AI crawlers** (`tools.ai_visibility_generate_ai_robots_rules.get`): Write robots.txt groups for every AI crawler from a simple policy: allow or block search crawlers, crawlers that fetch pages when a user asks, and training crawlers, keeping private paths private. Use this when someone wants to allow AI search but block AI training (or any other mix), or asks for an AI-ready robots.txt. Returns the text to paste plus notes on crawlers that may ignore robots.txt.
