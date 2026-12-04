# DPOLens

Privacy law your AI assistant can cite: the exact clause and its version. GDPR and UAE PDPL today.

Hosted MCP server `https://mcp.dpolens.com/`, listed in the official MCP registry as `com.dpolens/dpolens`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search the law** (`tools.dpolens_search_policies.search`): Search the privacy law this community version holds. Call this before writing or changing code that collects, stores, logs, shares or deletes personal data, and before answering a question about what the law requires. What comes back is the clause itself, word for word, with the key, document and version to cite it by. Ask in general terms: what the code does, with which kind of personal data. Leave out names, real people's details, secrets and anything internal to your project: the clause is found without them. Questions asked here are kept 30 days, with nothing about who asked.
- **List what can be cited** (`tools.dpolens_list_documents.get`): List the laws this community version can cite, and which version of each is in force.
