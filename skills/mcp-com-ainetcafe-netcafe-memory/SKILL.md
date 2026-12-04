# com.ainetcafe/netcafe-memory

Cross-session, cross-device memory for your agent: remember and recall notes. No key to start.

Hosted MCP server `https://ainetcafe.com/mcp/memory?s=registry`, listed in the official MCP registry as `com.ainetcafe/netcafe-memory`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Recall stored memories** (`tools.netcafe_memory_recall.get`): Retrieve previously stored memories, optionally filtered by search query and/or project. Call at the start of work on a known project to restore context: why decisions were made, known fixes, preferences. Example — GET https://ainetcafe.com/t/recall?query=<what+to+remember> (needs a workspace/key for durable memory)
