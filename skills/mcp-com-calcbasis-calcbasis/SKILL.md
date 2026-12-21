# CalcBasis

Engineering calculations for agents: enforced units, validity checks, cited sources.

Hosted MCP server `https://mcp.calcbasis.com/mcp`, listed in the official MCP registry as `com.calcbasis/calcbasis`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search calculations** (`tools.calcbasis_search_calculations.search`): Find engineering calculations by keywords, a plain question, a standard or an id, in English or Chinese, for example 'bolt preload torque', 'how much torque for an M16 bolt', 'ASME B31.3 wall thickness' or '螺栓拧多大扭矩'. Name the thing and what you want to know about it; values such as '200 Nm' or '40 bar' are ignored, so leave them for run_calculation. Typos and common synonyms (water hammer = surge) are handled. Returns the 5 best matches by default, best first, each with a summary of what it computes and why it matched: read the summaries and pick the one that fits, the first is not always it. 
- **Check the service** (`tools.calcbasis_ping.get`): Check that the CalcBasis gateway and calculation engine are reachable. Returns versions and the limits of the public beta.
