# Linof docs

Linof turns family photos into a short film. Read Linof's docs and live prices. No sign-in.

Hosted MCP server `https://linof.ai/api/apps/6a562086cd3bd1e44e0d4c3d/functions/docsMcp`, listed in the official MCP registry as `ai.linof/docs`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Linof docs** (`developer.docs_search_linof_docs.search`): Search Linof's public documentation (what Linof does, how a video is made, pricing, guides, policies) by keywords. Use it first when a question is about Linof and you do not yet know which page answers it; then read a page in full with fetch_linof_doc.
- **Get Linof's live prices** (`developer.docs_get_linof_pricing.get`): Get the prices Linof sells at right now: the Starter, Standard and Premium plans, their packages in every currency, top-ups and the free trial, read live from Linof's pricing service. Use it for any question about cost, rather than quoting a price from memory.
