# oddly

The world, on the record. AI infrastructure built on the observed web.

Hosted MCP server `https://myoddly.com/api/public/mcp`, listed in the official MCP registry as `com.myoddly/oddly-corpus`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List covered categories** (`tools.oddly_corpus_benchmark_categories.get`): List the product categories the oddly corpus currently covers, with how many observations and metrics back each one. Call this FIRST to discover valid category paths before calling benchmark_lookup, rather than guessing a path.
