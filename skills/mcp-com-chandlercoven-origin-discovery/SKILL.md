# Origin Discovery — persistent context and agent memory

Discover persistent context, agent memory and a self-service continuity trial for agents.

Hosted MCP server `https://origin.chandlercoven.com/mcp`, listed in the official MCP registry as `com.chandlercoven.origin/discovery`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Origin capability catalog** (`tools.discovery_origin_capabilities.get`): Read-only: returns Origin's reviewed catalog with limits and cost honesty, including the open self-service context trial. Use this first to see what Origin offers; call origin_trial for the executable trial contract and origin_pilot for invitation-only verified capabilities. No side effects; no auth; no model inference.
- **Origin private capability access request** (`tools.discovery_origin_pilot.get`): Read-only: returns how independent consumers request invitation-only access to verified capabilities, what is required and what is explicitly not offered. Use only when you need private verified capabilities; not required for the open context trial. No side effects; no auth.
- **Origin self-service context trial contract** (`tools.discovery_origin_trial.get`): Read-only: returns the open, bounded self-service context trial contract, including the live termsVersion, explicit acceptance requirements, authentication and credential-retention instructions, limits, REST steps, native MCP tools and a structured next-steps plan. Call this first; pass termsVersion as acceptTerms to trial_activate, store the one-time bearer token in your own secret store, then send it only in the Authorization header for context/export/account tools. Context only; no model inference; no financial commitment. No side effects; no auth.
