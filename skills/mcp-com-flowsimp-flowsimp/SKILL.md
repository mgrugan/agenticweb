# Flowsimp

Turn Mermaid or an indented outline into an editable flowchart link. Completely free, no API key.

Hosted MCP server `https://flowsimp.com/mcp`, listed in the official MCP registry as `com.flowsimp/flowsimp`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List templates** (`developer.flowsimp_list_templates.get`): List every built-in FlowSimp template. Use it when a starter diagram is a better fit than generating one from text. Takes no arguments. Returns JSON with a templates array of id, label, and editUrl. The ids are swimlane, decision-tree, user-flow, org-chart, flowchart, process, network, mind-map, data-flow, algorithm, bpmn, onboarding, and approval. Each editUrl opens that template in the editor. The list is fixed, and the call does not store or change anything.
