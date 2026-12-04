# Macfax

Identify any Apple serial and read its device record, plus used-Mac prices, listings and checks.

Hosted MCP server `https://macfax.com/mcp`, listed in the official MCP registry as `com.macfax/macfax`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search live used-Mac listings** (`tools.macfax_search_mac_listings.search`): Live used-Mac listings aggregated across eBay, Craigslist, OfferUp, Swappa, Facebook and Reddit, with scam clusters, junk titles, classified-ad bait, auctions and stale/sold rows already filtered out. Every result deep-links to the source listing where the purchase happens. Filter by configuration, family, chip, RAM, storage, price ceiling, and verified-report tier.
- **Check Macfax limits** (`tools.macfax_get_macfax_limits.get`): What this caller may still do today: its serial lookup allowances and how much of each it has used in the last 24 hours. Macfax is free; the allowances only pace it. Anonymous callers get 5 new serials a day. A key takes an email, starts with 5 and gets 25 once the email is verified, within 200 distinct serials a day. Serials Macfax has already answered, pre-2021 serials and repeats within 24 hours do not count as new. Call this before a large batch of serials to find out whether it can be finished today.
