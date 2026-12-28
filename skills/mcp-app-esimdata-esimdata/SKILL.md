# esimdata: travel eSIM comparison

Neutral travel eSIM comparison: search and compare plans from many providers, ranked by price.

Hosted MCP server `https://esimdata.app/mcp`, listed in the official MCP registry as `app.esimdata/esimdata`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search travel eSIM plans** (`travel.esimdata_search_plans.search`): Find travel eSIM data plans for a destination from every provider esimdata tracks, ranked neutrally by price (or price per GB, or validity). Filter by trip length, data, unlimited, needs (hotspot, 5G, phone number, top-up, no ID check) and budget. By default the list has one plan per provider (its best match), so it compares providers rather than one shop's variants; set one_per_provider to false for every plan. Each result has a buy_url to the provider's page and the time the price was checked.
- **eSIM market for a country** (`travel.esimdata_country_overview.get`): A destination at a glance: how many plans and providers, best picks (cheapest, cheapest per GB, cheapest unlimited, cheapest week with 5 GB+, and that week with 5G or hotspot stated), which mobile networks the providers say they use there, and pay-as-you-go eSIMs billed per MB (no bundle).
- **eSIM providers tracked** (`travel.esimdata_list_providers.get`): Every eSIM provider esimdata compares, with its website and whether esimdata earns a commission when a traveller buys through it (ranking never depends on it).
