# ISMS Directory

Read-only search of a curated directory of ISO 27001, SOC 2 and compliance services.

Hosted MCP server `https://ismsdirectory.com/api/mcp`, listed in the official MCP registry as `com.ismsdirectory/isms-directory`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List catalog tags** (`search.isms_directory_list_categories.get`): List every tag used in one catalog dimension with the number of listed services carrying it. Use the returned tags as exact filter values for search_services.
