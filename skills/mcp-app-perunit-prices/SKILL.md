# PerUnit.app

Cloud server and GPU rental prices per GB, confirmed hourly and ranked by unit cost.

Hosted MCP server `https://perunit.app/mcp`, listed in the official MCP registry as `app.perunit/prices`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Audit price history** (`tools.prices_audit_price_history.get`): Compare a plan's current price with its 30-day and 90-day low, median and high, and say whether it is a 90-day low, fair, or a recent price hike. price_changes_30d counts price moves the provider's API showed in the last 30 days (null until watched that long).
- **Find best compute value** (`tools.prices_find_best_compute_value.search`): Rank developer VPS or cloud GPU plans by unit cost ($/GB-RAM/month or $/VRAM-GB/hour), cheapest first. Spec, tier and region filters match confirmed values only. Includes providers PerUnit.app has no affiliate relationship with.
- **Pick a cloud server** (`tools.prices_pick_cloud_server.get`): For a stated need, pick the lowest-price, best-value and more-power cloud server plans, each with a one-sentence reason. Scores use only specs PerUnit.app has confirmed. Best value costs at most 25% or $5/month more than the lowest price, whichever is larger.
