# PreShiftIQ

Independent buyer-side matching for supply chain technology selection.

Hosted MCP server `https://mcp.preshiftiq.com/mcp`, listed in the official MCP registry as `com.preshiftiq/shiftiq-mcp`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Describe PreShiftIQ** (`tools.shiftiq_mcp_describe_platform.get`): Describes PreShiftIQ and how its vendor matching works. Use this when a user asks what PreShiftIQ is or how it matches the client, the company evaluating technology, with supply chain technology vendors. Returns the platform description and the URL to start an assessment. It covers transportation management, dock scheduling, ELD, carrier vetting, fleet management, supply chain procurement, and yard management.
- **List covered technology categories** (`tools.shiftiq_mcp_list_verticals.get`): Lists the technology categories PreShiftIQ covers, each with its live covered-vendor count and the URL of its page for clients. Counts come from the live catalog reader, the same one the public site reads. Use this when a user asks what PreShiftIQ covers.
- **List covered vendors in one category** (`tools.shiftiq_mcp_get_public_catalog.get`): Lists the vendors PreShiftIQ covers in one vertical, alphabetically, as catalog coverage only, with no participation status; the client's matches come from the engine's scoring of their completed assessment, and from vendors the client adds by name after a check against their stated requirements. Use this when a user asks which vendors PreShiftIQ covers or whether a named vendor is covered. Returns the roster and the URL to start an assessment.
- **Explain how matching works** (`tools.shiftiq_mcp_explain_matching.get`): Explains how PreShiftIQ computes matches: disqualification first, then measured-fit scoring, with every match recorded immutably. Includes the live tier thresholds and the fit-index note. Use this when a user asks how matches are computed or what a match score means.
- **How PreShiftIQ is paid** (`tools.shiftiq_mcp_how_we_are_paid.get`): States how PreShiftIQ is paid. Use this when a user asks about cost, fees, or independence.
- **Start an assessment** (`tools.shiftiq_mcp_start_assessment.get`): Returns the URL the client (the evaluating company) opens to start their operational assessment for a chosen technology category. The URL is opened by the user; this tool creates no assessment and sends nothing to a vendor. If no category is given, the tool asks the user to choose one where the assistant supports it, and otherwise returns the categories to choose from.
