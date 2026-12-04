# TypedPull

Return only the schema fields you name from one public web page. No raw HTML.

Hosted MCP server `https://typedpull.peerfoundry.ai/mcp`, listed in the official MCP registry as `ai.peerfoundry/typedpull`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List extractors** (`tools.typedpull_extractors_list.get`): List active pages, fields, and a sample schema. This does not fetch a page. No caller key is required.
- **List extractors** (`tools.typedpull_extractors_list2.get`): List active pages, fields, and a sample schema. This does not fetch a page. No caller key is required.
