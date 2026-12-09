# Click Decay

CTR change, click decomposition and known Search Console data anomalies for numbers you provide.

Hosted MCP server `https://clickdecay.com/mcp`, listed in the official MCP registry as `com.clickdecay/mcp-server`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Project clicks at a CTR** (`search.mcp_server_project_clicks_at_ctr.get`): Calculates the clicks a number of impressions would earn at a CTR you choose (impressions × CTR). Use it for a what-if on one period; compare_ctr_periods is for two observed periods and impressions_needed_for_clicks for the opposite direction. The result is a modelled value and may be fractional.
- **Impressions needed for a click target** (`search.mcp_server_impressions_needed_for_click.get`): Calculates how many impressions a click target needs at a CTR you choose (clicks ÷ CTR). Use it to size a goal; project_clicks_at_ctr goes the other way. The result is a modelled value. With a CTR of 0 there is no answer, and the result gives the reason instead of a number.
- **Check known Search Console reporting issues** (`search.mcp_server_check_gsc_reporting_issues.get`): Lists the known Google Search Console reporting issues, taken from Google's own notices, that overlap the dates you give, with the affected metrics, the sources they apply to and the source link. Without dates it lists every known issue. compare_ctr_periods runs the same check on its own periods; this tool is for dates you compare elsewhere.
