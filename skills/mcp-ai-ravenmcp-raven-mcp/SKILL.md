# Raven

Design intelligence for coding agents: audits, design systems, and a taste profile agents consult.

Hosted MCP server `https://mcp.ravenmcp.ai/api/mcp`, listed in the official MCP registry as `ai.ravenmcp/raven-mcp`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get Principles** (`tools.raven_mcp_get_principles.get`): Get design principles relevant to a UI context. Returns usability heuristics, laws of UX, Gestalt principles, accessibility requirements, typography rules, and color theory — matched to what you're designing.
- **Search Knowledge** (`tools.raven_mcp_search_knowledge.search`): Search across all design principles, UI patterns, and business strategies. Use when you need to find specific guidance or don't know which category to look in.
- **Get D4D Framework** (`tools.raven_mcp_get_d4d_framework.get`): Get the Design for Delight (D4D) framework templates. Returns customer problem statement, ideal state, hypothesis, LOFA, and experiment templates for structured product thinking.
- **List Design Systems** (`tools.raven_mcp_list_design_systems.get`): Browse available design systems for tokens. Filter by category (component-library, consumer, developer, fintech, framework, platform, productivity) or search by name.
