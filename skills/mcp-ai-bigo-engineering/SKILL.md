# BigO.ai Engineering

Read-only data structure and algorithm complexity reference and deterministic recommendations.

Hosted MCP server `https://bigo.ai/mcp`, listed in the official MCP registry as `ai.bigo/engineering`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **lookup_implementation** (`data.engineering_lookup_implementation.search`): Discover complete first-party runtime-tested data structure implementations. Filter by exact structure slug and/or lowercase language. Returns canonical source, SHA-256, reproducible test record, contract and dependency links, and explicit formal-verification limits. No arbitrary code execution or guarantees; unavailable combinations return not_available.
- **lookup_language_collection** (`data.engineering_lookup_language_collection.search`): Look up documented or modeled operation-level collection complexity for a selected language and library version. Omit filters to discover available languages; unknown versions or operations are rejected.
- **list_structures** (`data.engineering_list_structures.get`): List catalog structures, optionally filter by core/composite and name or slug.
- **design_top_k** (`data.engineering_design_top_k.get`): Recommend exact top-K architecture from explicit update, delete, rank, identity and memory requirements. Returns unsupported when constraints conflict.
- **design_cache** (`data.engineering_design_cache.get`): Design an entry-bounded cache with eviction and expiration constraints.
- **recommend_structure** (`data.engineering_recommend_structure.get`): Select a conventional structure for a supported workload. Returns architecture, tradeoffs and limitations; not general-purpose synthesis.
