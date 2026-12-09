# Voxell Forge (Cited Answers, Contradiction X-Ray & Embeddings)

Verified docs & compliance resolver, cited answers, contradiction X-Ray audits, and embeddings.

Hosted MCP server `https://api.voxell.ai/mcp/try`, listed in the official MCP registry as `ai.voxell/forge`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Resolve Library, Framework, or Compliance Standard ID** (`developer.forge_resolve_library_id.get`): Zero-auth Context7-compatible resolver. Fuzzy-matches natural language library, framework, cloud, or compliance standard names (for example 'nextjs', 'tailwind', 'cloudflare workers', 'stripe', 'vertex', 'google adk', 'hipaa', 'nist', 'eu ai act', 'voxell') against all indexed public Voxell Forge Atlas Spaces, returning matching Space slug (library_id), title, doc_count, active_conflicts, and /s/{slug}/mcp URL.
