# Wisty UI

Find, read and install shadcn components with Salesforce Lightning's look, for Radix and Base UI.

Hosted MCP server `https://ui.wisty.ai/mcp`, listed in the official MCP registry as `ai.wisty/ui`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Wisty UI** (`search.ui_search_components.search`): Find Wisty UI items by the job they do, best first. Each match gives its name, kind (primitive, component, block, helper) and description. A block is a finished section built from components and primitives over sample data, to install and edit: when the job is a whole section, start from its block, not its parts. Read a match with get_component.
- **List Wisty UI** (`search.ui_list_components.get`): List every Wisty UI item by kind, with its first sentence. Primitives are shadcn's own components with the Salesforce look; components are what shadcn lacks, like lookup; blocks are finished Salesforce sections over sample data; helpers turn records into a block's props. Prefer search_components when you know the job.
