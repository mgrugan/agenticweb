# analytics.usa.gov (federal web traffic)

See how many people are on US government websites right now and which federal domains get the most visits.

- **Category:** government
- **Website:** https://analytics.usa.gov/data
- **API:** https://analytics.usa.gov
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Active users on federal sites right now

`government.us_analytics_usa_web_traffic.get` · `GET /data/live/realtime.json` · passed 3/3 live tests, ~179 ms

Example:

```json
{
  "action": "government.us_analytics_usa_web_traffic.get",
  "inputs": {}
}
```

### Most visited federal domains in the last 30 days

`government.us_analytics_usa_web_traffic2.get` · `GET /data/live/top-domains-30-days.json` · passed 3/3 live tests, ~206 ms

Example:

```json
{
  "action": "government.us_analytics_usa_web_traffic2.get",
  "inputs": {}
}
```

## Site map

Crawled 3 page(s) on https://analytics.usa.gov.
Forms found: 3 (3 search).

