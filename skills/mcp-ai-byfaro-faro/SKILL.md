# Faro

Search companies by API, MCP and pricing signals, and score any website's AI visibility

Hosted MCP server `https://byfaro.ai/mcp`, listed in the official MCP registry as `ai.byfaro/faro`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search the Agent Registry** (`search.faro_search_businesses.search`): Search Faro's Agent Registry for real companies filtered by machine-readable capability: public API documentation, llms.txt, an MCP server, structured pricing, whether they permit AI crawlers, and minimum AI visibility score. Use this when you need to find or shortlist vendors an agent can actually work with, rather than guessing from a web search. Returns domain, score, grade and capability flags.
