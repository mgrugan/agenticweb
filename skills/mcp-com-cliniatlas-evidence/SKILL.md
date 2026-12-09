# CliniAtlas Evidence

Free medical evidence tools: graded CliniAtlas answers, PubMed metadata and EU SmPC links.

Hosted MCP server `https://ydjbww4h7sfqc3sf2wcf26mfbq0bwvfu.lambda-url.eu-central-1.on.aws/public/mcp`, listed in the official MCP registry as `com.cliniatlas/evidence`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search the CliniAtlas evidence library** (`tools.evidence_search_evidence_library.search`): Find published CliniAtlas evidence answers matching a clinical question. Call this first for a clinical question: it is instant and has no daily limit. Returns question, summary and link for each match. The library is a set of worked answers to common questions; when one matches, use get_evidence_answer for the full answer. locale (for example de, fr, hr) returns translated answers where they exist.
