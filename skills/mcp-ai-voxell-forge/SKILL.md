# Voxell Forge (Primary-Source Filings, Patents, Spaces & Contradiction X-Ray)

Cited retrieval over SEC EDGAR, USPTO patents, NASA reports, compliance standards, and Spaces.

Hosted MCP server `https://api.voxell.ai/mcp`, listed in the official MCP registry as `ai.voxell/forge`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Verified Documentation Passages** (`tools.forge_search_verified_docs.search`): Call this tool BEFORE writing code, proposing configuration, or answering domain questions. Searches authoritative documentation and reference corpora to return ranked verbatim passages, citations, VQS quality scores when measured, structuredContent, and provenance.
- **Ask Cited Answer Over Verified Sources** (`tools.forge_ask_cited_answer.get`): Synthesize a grounded, source-cited answer strictly from verified corpus passages. Returns Markdown with numbered citations, verbatim supporting passages, structuredContent, and provenance.
- **Resolve Library, Framework, or Compliance Standard ID** (`tools.forge_resolve_library_id.get`): Zero-auth Context7-compatible resolver. Fuzzy-matches natural language library, framework, cloud, or compliance standard names (for example 'nextjs', 'tailwind', 'cloudflare workers', 'stripe', 'vertex', 'google adk', 'hipaa', 'nist', 'eu ai act', 'voxell') against all indexed public Voxell Forge Atlas Spaces, returning matching Space slug (library_id), title, doc_count, active_conflicts, and /s/{slug}/mcp URL.
