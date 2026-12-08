# Junely — Colorado Kids’ Camps & After-School

Daily-verified Colorado kids' camps & after-school programs: real availability, ages, prices.

Hosted MCP server `https://junely.co/mcp`, listed in the official MCP registry as `co.junely/junely`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search kids’ camps & after-school programs** (`tools.junely_search_programs.search`): Search Junely’s catalog of kids’ summer camps and after-school programs (coverage today: Colorado and Texas), checked against each provider’s own page. Filter by child age, month, region, category, price, and open availability. Freshness is per row, not daily: every result starts from its captured extraction date (can be weeks old); live_verified additionally means Junely re-checked that program’s own page today for after-school listings, or confirmed plausible status/dates at last capture for camp listings — it is not proof every listing was checked today.
- **What’s open right now** (`tools.junely_whats_open.get`): Programs currently OPEN for registration, most recently updated first — Junely’s honesty signal. Freshness is per row, not a blanket re-check: live_verified means Junely re-checked that program’s own page today for after-school listings; for camps it only reflects the status/dates captured at last extraction, not a same-day check. Rows without live_verified reflect their captured extraction date, which can be weeks old. Optional filters: region, category, age, vertical.
