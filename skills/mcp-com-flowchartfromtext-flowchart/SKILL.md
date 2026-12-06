# Flowchart From Text — Text-to-Mermaid Flowchart Generator

Convert structured text into Mermaid flowcharts and validate Mermaid diagram syntax.

Hosted MCP server `https://flowchartfromtext.com/api/mcp`, listed in the official MCP registry as `com.flowchartfromtext/flowchart`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Convert structured text or outline into a Mermaid flowchart** (`tools.flowchart_text_to_mermaid_flowchart.get`): Deterministically convert a plain-text step list, numbered list, indented outline, or arrow chain (A -> B -> C) with optional Yes/No decision branches into valid Mermaid flowchart syntax, returning node and edge metadata. Pure rule-based engine with no LLM calls.
