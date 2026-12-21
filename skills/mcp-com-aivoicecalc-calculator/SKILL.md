# AI Voice & Video Pricing Calculator

Free read-only MCP server and REST API for AI voice and video tool pricing. Compare plans by usage.

Hosted MCP server `https://aivoicecalc.com/mcp`, listed in the official MCP registry as `com.aivoicecalc/calculator`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **list_tools** (`media.calculator_list_tools.get`): List the tools in the AIVoiceCalc planner, supported workflows and verification dates.
- **get_pricing** (`media.calculator_get_pricing.get`): Get published USD plan charges and quotas for a tool. Annual prices are full invoices.
