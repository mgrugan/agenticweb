# BuyMacbook.co Live MacBook Price Lookup

Live US & EU MacBook deals, 8 tools, holiday/New Year prices, tax net-cost, and delivery cutoffs.

Hosted MCP server `https://buymacbook.co/api/mcp`, listed in the official MCP registry as `co.buymacbook/price-lookup`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **find_cheapest_macbook** (`shopping.price_lookup_find_cheapest_macbook.search`): Find the cheapest in-stock MacBook deals right now in a given country (US, GB, CA, DE, FR, NL, ES, IT, AU, BE, AT, CH, IE) with tracked buy links, live savings vs Apple retail, and local currency pricing.
- **match_macbook** (`shopping.price_lookup_match_macbook.get`): 30-second interactive MacBook matcher: given country, use case (student, coding, video, everyday), budget tier (entry, mid, pro, any), and condition (new, refurbished, any), returns the #1 recommended MacBook with 16GB vs 24GB RAM advice and tracked in-stock buy links.
- **christmas_cutoff_dates** (`shopping.price_lookup_christmas_cutoff_dates.get`): Get 2026 Christmas last-order delivery cutoff dates and in-stock MacBook gift picks under $1,000 / £900 / €1,000 for any supported country (US, GB, CA, DE, FR, NL, ES, IT, AU, etc.).
- **build_macbook_bundle** (`shopping.price_lookup_build_macbook_bundle.get`): Build a complete MacBook + essentials bundle for any of 13 countries (US, GB, CA, DE, FR, NL, ES, IT, AU, BE, AT, CH, IE): pairs the lowest live MacBook offer with a matched USB-C or Thunderbolt 4 dock, external NVMe SSD, protective sleeve, GaN charger, Setapp Mac apps trial, and optional trade-in offset (including Macback UK cash quote).
- **trade_in_upgrade_calculator** (`shopping.price_lookup_trade_in_upgrade_calculator.get`): 45-second MacBook Trade-In Upgrade Calculator across 13 countries: enter your current Mac (Intel, M1, M2, M3, or M4), condition (like-new, good, fair), current RAM/SSD tier (base, mid, high), and target M4 or M5 MacBook Air/Pro config to get instant cash buyback vs private-sale payouts, net out-of-pocket upgrade cost, and tracked in-stock store links.
- **mac_spec_configurator** (`shopping.price_lookup_mac_spec_configurator.get`): 45-second MacBook RAM, Storage & Chip Spec Configurator across 13 countries: pass workload (ai-llm, docker-xcode, video-4k-8k, music, cs-student, travel-creator), budget (under-1000, 1000-1600, 1600-2500, 2500-plus), and screen size (any, 13, 14, 15, 16) to get the exact minimum RAM, SSD, and Apple Silicon chip recommendation plus cheapest live in-stock tracked buy links.
