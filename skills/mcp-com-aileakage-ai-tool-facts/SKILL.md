# AI Leakage facts

Read-only, dated facts on how 29 AI tools handle business data, and recent checked changes.

Hosted MCP server `https://aileakage.com/wp-json/ail/v1/mcp`, listed in the official MCP registry as `com.aileakage/ai-tool-facts`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List the AI tools AI Leakage covers** (`data.ai_tool_facts_list_tools.get`): Returns every AI tool AI Leakage (aileakage.com, New Zealand) has a source-read profile for, with the address of each profile. Use the tool value with the other two tools.
- **Recent checked changes to AI tools' data terms** (`data.ai_tool_facts_recent_changes.get`): Returns changes AI Leakage found and checked in the last 90 days in vendors' terms, privacy pages, pricing and similar documents, newest first, each with our own one-line summary, the date, our profile address and the vendor's page. Optionally for one tool.
