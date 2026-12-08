# FlareWarden

Check if a site or service like Stripe is down, and monitor your sites, cron jobs and status pages.

Hosted MCP server `https://mcp.flarewarden.com/mcp`, listed in the official MCP registry as `com.flarewarden/website-monitoring`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Explain a FlareWarden feature** (`tools.website_monitoring_explain_features.get`): Use this when the user asks what FlareWarden can do or what it costs: "can FlareWarden watch cron jobs?", "how do you confirm an outage?", "what does a status page cost?", SSL certificate expiry, DNS changes, heartbeats, third-party dependencies, SLA and uptime reports, maintenance windows, alerts to Slack. Returns a catalogue of features (what each does, when it helps, how it works, its limits and plans) and the plans with their prices and limits. Pass a topic to get only the matching features; leave it out for all of them.
- **Search FlareWarden's help docs** (`tools.website_monitoring_search_help.search`): Use this when the user asks how to do something in FlareWarden, such as adding a custom domain to a status page, sending alerts to Slack, adding a cron job heartbeat, allowlisting probe IPs or inviting a teammate. Searches the documentation at flarewarden.com/docs and returns the best-matching passages with links to their pages.
