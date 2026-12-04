# AstraNL renovation cost and contractor check (NL)

Dutch renovation cost estimate with signed receipt, contractor check, permit fees, material prices.

Hosted MCP server `https://astranl.com/mcp/streamable?profile=core`, listed in the official MCP registry as `com.astranl/renovation-estimate-nl`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Renovation cost estimate, Netherlands (verbouwing kosten)** (`tools.renovation_estimate_astranl_renovation_estimate.get`): Rough cost of a renovation or home repair job in the Netherlands (verbouwing kosten, renovatie kosten, schilderen kosten per m2, renovation cost Netherlands). Call it when someone asks what a job such as painting, roofing, flooring, plumbing, insulation or a general renovation will roughly cost in a Dutch city, before quotes are requested. Input: one job category, the area in m2 and the city. Returns a planning figure in EUR: labour hours (h) times an hourly rate (EUR per hour, excluding VAT) plus the listed material lines in EUR, a low, typical and high range in EUR, the VAT basis of every am
