# GeezerKeeper Referral Exit Routes and Deadlines

Read-only senior-care exit routes, duplicate-referral deadlines, and templates; no PII or sending.

Hosted MCP server `https://geezerkeeper.com/mcp`, listed in the official MCP registry as `com.geezerkeeper/referral-exit-routes`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get canonical GeezerKeeper business information** (`tools.referral_exit_routes_get_info.get`): Return canonical public business identity, contact, pricing range, and privacy-boundary information (PUBLICMCP v0.3). Accepts no inputs.
- **Get GeezerKeeper services and current prices** (`tools.referral_exit_routes_get_services.get`): Return the current free, $19 consumer, and $59 professional self-serve options. The optional category is enumerated and cannot carry personal information.
- **Get GeezerKeeper delivery coverage** (`tools.referral_exit_routes_get_location.get`): Return online delivery and U.S. service coverage without exposing a private street address or accepting a location input.
- **Look up a senior-living duplicate-referral deadline** (`tools.referral_exit_routes_lookup_duplicate_referral_de.search`): Return source-maintained public duplicate-referral deadline and reporting-route facts for Caring.com or A Place for Mom, plus the current professional tracking fit. Input is only an enumerated network; never provide lead or prospect information.
- **Look up a senior-care referral exit route** (`tools.referral_exit_routes_lookup_exit_route.search`): Return a maintained stop-contact and privacy route for one supported senior-care referral network. Input is only a network identifier; never provide personal information.
- **Get an unfilled stop-contact request template** (`tools.referral_exit_routes_get_unfilled_request_templat.get`): Return an unfilled template for a referral network or an identifiable provider. The server accepts no personal fields and never sends the request. Replace bracketed placeholders locally.
