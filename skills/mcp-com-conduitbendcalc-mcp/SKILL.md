# ConduitBendCalc MCP Server

Calculate EMT, IMC, and Rigid conduit offsets, 90° stubs, 3-pt/4-pt saddles, and rolling offsets.

Hosted MCP server `https://conduitbendcalc.com/mcp`, listed in the official MCP registry as `com.conduitbendcalc/mcp`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **calculate_conduit_bend** (`tools.mcp_calculate_conduit_bend.get`): Calculate NEC-compliant electrician conduit bend marks (Offset, 90-degree Stub-Up, 3-Point Saddle, 4-Point Saddle, Rolling Offset) for EMT, IMC, or Rigid conduit with decimal inches and 1/16-inch tape-measure fractions.
- **ConduitBendCalc Overview & Reference Guides** (`tools.mcp_get_site_overview.get`): Return structured overview, primary interactive browser tool URL, and published reference guides for ConduitBendCalc (conduitbendcalc.com). Read-only.
