# API Keg — Unified 26-Service Catalog & Router

Search, inspect schemas, dry-run, and invoke 69 deterministic tools across 26 API Keg services.

Hosted MCP server `https://apikeg.com/mcp`, listed in the official MCP registry as `com.apikeg/hub`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search All 26 API Keg Services & 69 Tools** (`shopping.hub_search_apikeg_tools.search`): Free ($0.00). Searches the API Keg catalog by natural-language task, keyword, or vertical category to find the exact tool name, pricing, REST URL, and MCP endpoint. When to use: call first when discovering which API Keg tool solves a task. Sibling tools in this server: "describe_apikeg_tool" (inspect full input/output JSON Schema and examples); "call_apikeg_tool" (validate with dryRun or execute any tool).
