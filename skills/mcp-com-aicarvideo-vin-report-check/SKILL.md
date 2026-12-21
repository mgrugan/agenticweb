# VIN Report Check

Free VIN decode via NHTSA vPIC plus check for buyer-sent vehicle history report links.

Hosted MCP server `https://vin-mcp.aicarvideo.com/mcp`, listed in the official MCP registry as `com.aicarvideo/vin-report-check`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Decode VIN facts (NHTSA vPIC)** (`tools.vin_report_check_decode_vin_facts.get`): Use when someone needs the basic, verifiable facts behind a VIN, for example before writing a car listing so that no equipment is invented, or to sanity-check a VIN a seller sent. Input: vin (17 characters; partial VINs with * are decoded partially), optional model_year. Validates length, characters (no I/O/Q) and the check digit, then decodes via the free public NHTSA vPIC API (no key). Returns only decoded facts (make, model, model year, body, engine, plant, etc. when NHTSA has them), the vPIC messages, a list of things to verify yourself, and links to the free NHTSA recall lookup and NICB V
- **Check a vehicle history report link** (`tools.vin_report_check_check_vin_report_link.get`): Use when a private seller got a link or domain from a supposed buyer (typically on Facebook Marketplace) asking them to buy a vehicle history report on that site. Input: link (URL or bare domain), optional vin. The server never opens the link. Returns whether the domain matches a documented warning pattern (listed only with public, dated sources), is an official resource, or is not in the documented list, plus link red flags (lookalike names, raw IPs, .vin domains), how the pattern works, what to do, and the official free checks (NICB VINCheck, NHTSA recalls, NMVTIS provider list). With a vin 
