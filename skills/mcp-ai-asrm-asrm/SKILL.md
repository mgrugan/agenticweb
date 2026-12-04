# ASRM (AI Search Rank Monitor)

Check a website's AI readiness and answer AI visibility and GEO questions from ASRM's guides.

Hosted MCP server `https://asrm.ai/mcp`, listed in the official MCP registry as `ai.asrm/asrm`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search ASRM's AI visibility guides** (`search.asrm_search_guides.search`): Search ASRM's published guides on AI visibility and generative engine optimization (GEO): how ChatGPT, Claude, Perplexity and Gemini choose which brands to mention and cite, how to get cited, how to track brand mentions, share of voice, and what an AI visibility score measures. Returns titles, summaries and urls; follow with get_guide for the full text. Omit query to list the newest guides.
