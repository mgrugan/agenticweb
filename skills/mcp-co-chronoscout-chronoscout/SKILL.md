# Chronoscout

Stock status, prices, specs and buying verdicts for 17,400+ microbrand and independent watches.

Hosted MCP server `https://chronoscout.co/mcp`, listed in the official MCP registry as `co.chronoscout/chronoscout`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get watch buying verdict** (`finance.chronoscout_get_watch_details.get`): Get chronoscout's buying-intelligence read on a specific microbrand watch: a verdict (buy_now, buy_soon, no_rush, track or waitlist_watch) plus the evidence behind it as tiers — scarcity and sellout speed. The full scores and availability history are on the watch page (url). This is the answer to "should I buy this now, wait, or just track it". Input: the watch's brand and model name, as shown in search_watches results.
