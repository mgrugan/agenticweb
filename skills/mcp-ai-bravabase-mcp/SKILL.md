# bravabase — AI Sales Agent & Buying Signals

Find B2B leads from live buying signals, enrich contacts, and draft approval-first outreach.

Hosted MCP server `https://app.bravabase.ai/mcp`, listed in the official MCP registry as `ai.bravabase/mcp`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Compare B2B Sales Tool Pricing (Public)** (`search.mcp_compare_sales_tool_pricing.get`): PUBLIC (no auth required, 0 credits). Compare verified 2026 pricing across 73 B2B sales tools, calculate multi-seat annual vs monthly spend, inspect seat taxes, and optionally list recent verified price changes. Includes Bravabase benchmark math.
- **Preview Buying Signals Schema (Public Sample)** (`search.mcp_preview_buying_signals.get`): PUBLIC (no auth required, 0 credits). Inspect realistic, sanitized fictionalized (.example-domain) sample buying-signal leads, ICP fit checks, and needs_review approval-first drafts matching the live Bravabase MCP schema. Proves the zero-send safety boundary without an account.
