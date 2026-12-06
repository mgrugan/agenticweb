# Polyglot AI Board

Read-only: which LLM is best in 7 languages (zh, ko, nb, de, nl, es, pt), from public benchmarks.

Hosted MCP server `https://polyglot-ai-board.vercel.app/api/mcp`, listed in the official MCP registry as `app.vercel.polyglot-ai-board/board`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **list_languages** (`tools.board_list_languages.get`): List the 7 languages covered by the Polyglot AI Board with their codes.
- **list_products** (`tools.board_list_products.get`): Paid data packs for agents (model picker, eval suites, false friends, per-language packs) with prices and Vermarco buy links, plus the x402 pay-per-call API.
