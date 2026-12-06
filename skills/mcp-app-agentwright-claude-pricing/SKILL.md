# Claude API Pricing

Current Claude API prices and cost estimates with prompt caching and Batch API pricing.

Hosted MCP server `https://agentwright.app/mcp`, listed in the official MCP registry as `app.agentwright/claude-pricing`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List Claude models and prices** (`developer.claude_pricing_list_claude_models.get`): List current Claude API models with their prices in USD per million tokens: input, output, prompt-cache writes (5 min / 1 h), cache reads, and the Batch API discount.
- **Compare Claude model costs** (`developer.claude_pricing_compare_claude_models.get`): Compare what the same workload costs on every Claude model, cheapest first. Give tokens per request and the number of requests (e.g. per user per month).
