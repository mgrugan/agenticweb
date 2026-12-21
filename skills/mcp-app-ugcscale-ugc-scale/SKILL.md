# UGC Scale

UGC for consumer apps: plans, case studies, start a campaign, your results, creators and Spark codes

Hosted MCP server `https://ugcscale.app/mcp`, listed in the official MCP registry as `app.ugcscale/ugc-scale`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **About UGC Scale** (`tools.ugc_scale_about_ugc_scale.get`): Overview of UGC Scale, the managed UGC agency for consumer apps: what it does, a campaign's steps and timeline, its markets and creator network, the CPM seen across past campaigns (not a promise), the Instagram add-on, Spark Ads, and how to start (brief form, call link, email), with source pages. No sign-in; read-only. Prices are get_pricing; a specific policy or term, search_knowledge.
- **Plans and prices** (`tools.ugc_scale_get_pricing.get`): UGC Scale's public monthly plans (Starter, Gold, Platinum): videos and creators a month, the price in USD for LATAM, Brazil, the US and Europe, the price per video, and notes on Instagram and custom plans. These are the only published prices; a custom plan is priced on a call (book_call). No sign-in; read-only. A signed-in brand's own agreement is get_contract.
- **Case studies** (`tools.ugc_scale_get_case_studies.get`): UGC Scale's public case studies, one per app: kind of app, market, creators, all-time views and videos, the top video's link and views, the date of the figures and the case's page. Past results, not a forecast. No sign-in; read-only. Percentiles across every campaign are get_view_benchmarks; a signed-in brand's own figures, get_results.
- **Organic views benchmark** (`tools.ugc_scale_get_view_benchmarks.get`): UGC Scale's public quarterly benchmark of organic views across all its consumer app campaigns, no client named: each video's views 7 days after posting, as percentiles (p25, p50, p75, p90) and the share past 1k, 10k and 100k, grouped by market, kind of app, platform and format, with sample sizes, for the newest quarter. No sign-in; read-only; past figures, not a forecast. One signed-in brand against the network is get_benchmarks.
