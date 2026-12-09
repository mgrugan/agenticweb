# headlesslaw MCP server

Verbatim text of EU financial and digital regulation, with official sources. Not legal advice.

Hosted MCP server `https://mcp.headlesslaw.com/mcp`, listed in the official MCP registry as `com.headlesslaw/headlesslaw`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search documentation** (`tools.headlesslaw_searchdocumentation.search`): Search the headlesslaw corpus: the verbatim text of EU financial and digital regulation (Level 1 acts, their Level 2 technical standards and Level 3 guidelines and Q&As) and the definitions. Returns matching passages, each with its page title and page address. Use getPage with a returned address to read the whole page. Results are the official text as published on the site, without commentary.
- **Search provisions** (`tools.headlesslaw_search.search`): Deterministic search over the provisions and documents of the corpus (citation resolver first, then keyword and semantic legs fused by rank). Returns provision objects with their URLs, match basis, status/version/check line, as_of, coverage and limits; a zero is never returned without what was searched.
