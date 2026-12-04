# GVE Public Governed Knowledge

Read-only public, governed enterprise knowledge published by GVE, with provenance and validation.

Hosted MCP server `https://objects.globalvisibilityengine.com/public-enterprise-exposure/_agent/mcp`, listed in the official MCP registry as `com.globalvisibilityengine/public-knowledge`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List public knowledge tenants** (`tools.public_knowledge_list_tenants.get`): Lists the organizations whose public governed knowledge GVE publishes, with the object types and counts each one exposes.
- **Search public objects** (`tools.public_knowledge_search.search`): Lexical search over the labels and descriptions of the public objects. Returns identifiers to pass to fetch.
